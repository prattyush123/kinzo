import { randomBytes,createHash } from 'node:crypto';
const hash = secret => createHash('sha256').update(secret).digest('hex');
export function schoolRoutes(db){
  db.exec(`CREATE TABLE IF NOT EXISTS school_members(room TEXT,owner TEXT,role TEXT,PRIMARY KEY(room,role));
    CREATE TABLE IF NOT EXISTS coursework(room TEXT,task TEXT,submitted INTEGER,answer TEXT,attachment TEXT,PRIMARY KEY(room,task));
    CREATE INDEX IF NOT EXISTS coursework_task ON coursework(task);
    CREATE TABLE IF NOT EXISTS school_chat(id INTEGER PRIMARY KEY,room TEXT,role TEXT,stamp INTEGER,data TEXT,nonce TEXT,UNIQUE(room,role,nonce));
    CREATE INDEX IF NOT EXISTS chat_room ON school_chat(room,id);
    CREATE TABLE IF NOT EXISTS blocked_links(room TEXT,owner TEXT,role TEXT,PRIMARY KEY(room,owner));
    CREATE TABLE IF NOT EXISTS family_info(room TEXT,kind TEXT,data TEXT,version INTEGER,PRIMARY KEY(room,kind));
    CREATE TABLE IF NOT EXISTS family_sos(room TEXT PRIMARY KEY,id TEXT,data TEXT);
    CREATE TABLE IF NOT EXISTS learning_snapshots(room TEXT PRIMARY KEY,data TEXT,version INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS student_codes(owner TEXT PRIMARY KEY,lookup TEXT UNIQUE,room TEXT,envelope TEXT);
    CREATE TABLE IF NOT EXISTS school_invites(hash TEXT PRIMARY KEY,room TEXT,role TEXT,expires INTEGER);
    CREATE TABLE IF NOT EXISTS school_entries(id INTEGER PRIMARY KEY,room TEXT,data TEXT);
    CREATE TABLE IF NOT EXISTS exhibition_imports(room TEXT PRIMARY KEY);
    CREATE INDEX IF NOT EXISTS school_room_entries ON school_entries(room,id);`);
  const columns=new Set(db.prepare("PRAGMA table_info(school_entries)").all().map(c=>c.name));
  if(!columns.has("author"))db.exec("ALTER TABLE school_entries ADD COLUMN author TEXT");
  if(!columns.has("published"))db.exec("ALTER TABLE school_entries ADD COLUMN published INTEGER");
  const publish=db.prepare("INSERT INTO school_entries(room,data,author,published) VALUES(?,?,?,?)");
  return function handle(path,body,owner,json,fail){
    const role=db.prepare('SELECT role FROM users WHERE id=?').get(owner).role;
    if(path==='/api/school/memberships'){
      const rooms=db.prepare('SELECT room FROM school_members WHERE owner=?').all(owner);
      return json(200,rooms.map(r=>r.room));
    }
    const room=body.room;
    if(path==='/api/school/connect-student'||path==='/api/school/connect-parent'){
      const required=path.endsWith('connect-parent')?'parent':'admin';
      if(role!==required)fail(403,'Incorrect account role');
      const student=db.prepare('SELECT s.room,s.envelope,u.displayName,u.handle FROM student_codes s JOIN users u ON u.id=s.owner WHERE s.lookup=?').get(String(body.lookup));
      if(!student)fail(404,'Student code not found');
      if(db.prepare("SELECT 1 FROM blocked_links WHERE room=? AND owner=?").get(student.room,owner))fail(403,"Connection revoked by student");
      db.prepare("INSERT OR IGNORE INTO school_members VALUES(?,?,?)").run(student.room,owner,required);
      const admin=db.prepare("SELECT owner FROM school_members WHERE room=? AND role=?").get(student.room,required);
      if(admin.owner!==owner)fail(409,'Student is already connected to another account for this role');
      return json(200,{envelope:student.envelope,name:student.displayName||student.handle,email:student.handle.includes('@')?student.handle:''});
    }
    if(path==='/api/school/task-counts'){
      if(role!=="admin")fail(403,"Administrator required");
      const rows=db.prepare(`SELECT task,count(submitted) AS total FROM coursework c
        JOIN school_members m ON m.room=c.room AND m.owner=? AND m.role='admin' GROUP BY task`).all(owner);
      return json(200,Object.fromEntries(rows.map(r=>[r.task,r.total])));
    }
    if(path==='/api/school/submissions'){
      if(role!=="admin")fail(403,"Administrator required");
      const results=db.prepare(`SELECT c.room,c.submitted,c.answer FROM coursework c
        JOIN school_members m ON m.room=c.room AND m.owner=? AND m.role='admin'
        WHERE task=? AND submitted IS NOT NULL AND submitted>?`).all(owner,String(body.task),Number(body.after)||0);
      return json(200,results);
    }
    if(path==='/api/school/batch'){
      if(role!=='admin')fail(403,'Administrator required');
      const {entries}=body;
      if(!Array.isArray(entries)||!entries.length||entries.length>500)fail(400,'Expected 1 to 500 entries');
      const member=db.prepare("SELECT 1 FROM school_members WHERE owner=? AND room=? AND role='admin'");

      db.exec("BEGIN IMMEDIATE");
      try {
        for(const entry of entries){
          if(typeof entry?.room!=="string"||!member.get(owner,entry.room))fail(403,"Student is not linked");
          if(typeof entry.data!=="string"||entry.data.length>24000||!/^[A-Za-z0-9+/=]+$/.test(entry.data))fail(400,"Invalid entry");
          publish.run(entry.room,entry.data,owner,Date.now());
          if(entry.task!==undefined){
            if(typeof entry.task!=="string"||!/^[a-f0-9-]{36}$/.test(entry.task))fail(400,"Invalid assignment");
            db.prepare("INSERT INTO coursework(room,task) VALUES(?,?)").run(entry.room,entry.task);
          }
        }
        db.exec("COMMIT");
      }catch(error){db.exec("ROLLBACK");throw error}
      return json(200,{count:entries.length});
    }
    if(typeof room!=='string'||!/^[a-f0-9-]{36}$/.test(room))fail(400,'Invalid student record');
    const member=db.prepare('SELECT role FROM school_members WHERE owner=? AND room=?').get(owner,room);
    if(path==='/api/school/student-code'){
      if(role!=='child'||(room!==owner&&member?.role!=='child'))fail(403,'Student record access denied');
      if(!/^[a-f0-9]{64}$/.test(body.lookup)||typeof body.envelope!=='string'||body.envelope.length>4096)fail(400,'Invalid code');
      if(!member)db.prepare("INSERT INTO school_members VALUES(?,?,'child')").run(room,owner);
      db.prepare("INSERT INTO student_codes VALUES(?,?,?,?) ON CONFLICT(owner) DO UPDATE SET lookup=excluded.lookup,room=excluded.room,envelope=excluded.envelope").run(owner,body.lookup,room,body.envelope);
      return json(200,{});
    }
    if(path==='/api/school/create'){
      if(role!=='admin')fail(403,'Administrator required');
      if(!member&&db.prepare("SELECT 1 FROM school_members WHERE room=?").get(room))fail(403,"Record is already assigned");
      if(!member)db.prepare('INSERT INTO school_members VALUES(?,?,?)').run(room,owner,role);
      return json(200,{});
    }
    if(path==='/api/school/join'){
      if(db.prepare("SELECT 1 FROM blocked_links WHERE room=? AND owner=?").get(room,owner))fail(403,"Connection revoked by student");
      if(member)return json(200,{});
      const invite=db.prepare('SELECT room FROM school_invites WHERE hash=? AND room=? AND role=? AND expires>?').get(hash(String(body.token)),room,role,Date.now());
      if(!invite)fail(403,'Invalid or expired invitation for this role');
      db.prepare('INSERT INTO school_members VALUES(?,?,?)').run(room,owner,role);
      db.prepare('DELETE FROM school_invites WHERE room=? AND role=?').run(room,role);
      return json(200,{});
    }
    if(!member)fail(403,'Student record access denied');
    if(path==='/api/school/links'){
      if(role!=="child")fail(403,"Student access required");
      return json(200,db.prepare(`SELECT m.role,u.displayName AS name,m.owner FROM school_members m JOIN users u ON u.id=m.owner WHERE m.room=? AND m.role!='child'`).all(room));
    }
    if(path==='/api/school/revoke'){
      if(role!=="child"||!["admin","parent"].includes(body.role))fail(403,"Student access required");
      const target=db.prepare("SELECT owner FROM school_members WHERE room=? AND role=?").get(room,body.role);
      if(!target||target.owner!==body.target)fail(409,"Connection changed. Refresh and retry.");
      db.exec("BEGIN IMMEDIATE");
      try{
        db.prepare("INSERT INTO blocked_links VALUES(?,?,?)").run(room,target.owner,body.role);
        db.prepare("DELETE FROM school_members WHERE room=? AND owner=?").run(room,target.owner);
        db.prepare("DELETE FROM school_invites WHERE room=?").run(room);
        if(body.role==="parent")db.prepare("DELETE FROM family_sos WHERE room=?").run(room);
        db.exec("COMMIT");
      }catch(e){db.exec("ROLLBACK");throw e}
      return json(200,{});
    }
    if(path==='/api/school/chat'){
      if(!db.prepare("SELECT 1 FROM school_members WHERE room=? AND role='admin'").get(room))fail(409,"Link a school account to start messaging.");
      if(body.data!==undefined){
        if(typeof body.data!=="string"||body.data.length>9000||!/^[A-Za-z0-9+/=]+$/.test(body.data)||typeof body.nonce!=="string"||!/^[a-f0-9-]{36}$/.test(body.nonce))fail(400,"Invalid message");
        db.prepare("INSERT OR IGNORE INTO school_chat(room,role,stamp,data,nonce) VALUES(?,?,?,?,?)").run(room,role,Date.now(),body.data,body.nonce);
      }
      const after=Number.isSafeInteger(body.after)?body.after:0;
      return json(200,db.prepare("SELECT id,role,stamp,data,nonce FROM school_chat WHERE room=? AND id>? ORDER BY id LIMIT 100").all(room,after));
    }
    if(path==='/api/school/family-info'){
      const {kind,data,version}=body;
      if(role==="admin"||!["health","position","focus"].includes(kind))fail(403,"Family access required");
      if(data!==undefined){
        if(role!=="child")fail(403,"Student access required");
        if(typeof data!=="string"||data.length>150000||!/^[A-Za-z0-9+/=]+$/.test(data))fail(400,"Invalid record");
        const current=db.prepare("SELECT version FROM family_info WHERE room=? AND kind=?").get(room,kind);
        if((current?.version||0)!==version)fail(409,"A newer record exists. Refresh and retry.");
        db.prepare("INSERT OR REPLACE INTO family_info VALUES(?,?,?,?)").run(room,kind,data,version+1);
      }
      return json(200,db.prepare("SELECT data,version FROM family_info WHERE room=? AND kind=? AND version>?").get(room,kind,Number(version)||0)||{});
    }
    if(path==='/api/school/my-work'){
      if(role!=="child")fail(403,"Student access required");
      return json(200,db.prepare("SELECT task,submitted FROM coursework WHERE room=? AND submitted IS NOT NULL").all(room));
    }
    if(path==='/api/school/submit'){
      if(role!=="child")fail(403,"Student access required");
      const {task,answer,attachment=null}=body;
      const valid=(v,max)=>typeof v==="string"&&v.length<=max&&/^[a-zA-Z0-9+/=]+$/.test(v);
      if(!valid(answer,50000)||(attachment!==null&&!valid(attachment,1800000)))fail(400,"Invalid assignment or file size");
      const submitted=Date.now();
      const result=db.prepare("UPDATE coursework SET submitted=?,answer=?,attachment=? WHERE room=? AND task=? AND submitted IS NULL")
        .run(submitted,answer,attachment,room,String(task));
      if(!result.changes)fail(409,"Assignment unavailable or already submitted");
      return json(200,{submitted});
    }
    if(path==='/api/school/attachment'){
      if(role!=="admin")fail(403,"Administrator required");
      const file=db.prepare("SELECT attachment FROM coursework WHERE room=? AND task=?").get(room,String(body.task));
      if(!file?.attachment)fail(404,"No attachment");
      return json(200,file);
    }
    if(path==='/api/school/learning-write'){
      if(role!=='child')fail(403,'Student access required');
      if(typeof body.data!=='string'||body.data.length>1500000||!/^[A-Za-z0-9+/=]+$/.test(body.data))fail(400,'Invalid learning record');
      db.prepare("INSERT INTO learning_snapshots VALUES(?,?,1) ON CONFLICT(room) DO UPDATE SET data=excluded.data,version=version+1").run(room,body.data);
      return json(200,{});
    }
    if(path==='/api/school/learning-read'){
      if(role!=='parent'&&role!=='child')fail(403,'Family access required');
      return json(200,db.prepare("SELECT data,version FROM learning_snapshots WHERE room=? AND version>?").get(room,Number(body.version)||0)||{});
    }
    if(path==='/api/school/child'){
      const child=db.prepare("SELECT u.displayName,u.handle FROM school_members m JOIN users u ON u.id=m.owner WHERE m.room=? AND m.role='child'").get(room);
      return json(200,{name:child?.displayName||child?.handle||null});
    }
    if(path==='/api/school/sos-trigger'){
      if(role!=='child')fail(403,'Student access required');
      if(!db.prepare("SELECT 1 FROM school_members WHERE room=? AND role='parent'").get(room))fail(409,'Link a parent first');
      if(!/^[a-f0-9-]{36}$/.test(body.id)||typeof body.data!=='string'||body.data.length>4096)fail(400,'Invalid alert');
      db.prepare("INSERT OR REPLACE INTO family_sos VALUES(?,?,?)").run(room,body.id,body.data);
      return json(200,{});
    }
    if(path==='/api/school/sos-status'){
      if(role==='admin')fail(403,'Family access required');
      return json(200,db.prepare("SELECT id,data FROM family_sos WHERE room=?").get(room)||{});
    }
    if(path==='/api/school/sos-resolve'){
      if(role!=='parent')fail(403,'Parent access required');
      if(!db.prepare("DELETE FROM family_sos WHERE room=? AND id=?").run(room,String(body.id)).changes)fail(409,'Alert changed. Refresh and try again.');
      return json(200,{});
    }
    if(path==='/api/school/read')return json(200,db.prepare('SELECT id,data FROM school_entries WHERE room=? AND id>? ORDER BY id DESC').all(room,Number.isSafeInteger(body.after)?body.after:0));
    if(role!=='admin')fail(403,'Administrator required');
    if(path==='/api/school/history'){
      const rows=db.prepare(`SELECT e.id,e.data,e.published,u.displayName AS author
        FROM school_entries e LEFT JOIN users u ON u.id=e.author
        WHERE e.room=? ORDER BY e.id DESC`).all(room);
      return json(200,rows);
    }
    if(path==='/api/school/import'){
      const entries=body.entries;
      if(!Array.isArray(entries)||!entries.length||entries.length>2000||entries.some(x=>typeof x!=="string"||!x.length||x.length>200000||!/^[A-Za-z0-9+/=]+$/.test(x)))fail(400,"Invalid examples");
      db.exec("BEGIN IMMEDIATE");
      try{
        const first=db.prepare("INSERT OR IGNORE INTO exhibition_imports VALUES(?)").run(room).changes;
        if(first){const insert=db.prepare("INSERT INTO school_entries(room,data) VALUES(?,?)");for(const entry of entries)insert.run(room,entry)}
        db.exec("COMMIT");return json(200,{count:first?entries.length:0});
      }catch(error){db.exec("ROLLBACK");throw error}
    }
    if(path==='/api/school/invite'){
      if(!['child','parent'].includes(body.role))fail(400,'Invalid invitation role');
      if(db.prepare('SELECT 1 FROM school_members WHERE room=? AND role=?').get(room,body.role))fail(409,'This role is already linked');
      const token=randomBytes(24).toString('hex');
      db.prepare('DELETE FROM school_invites WHERE room=? AND role=?').run(room,body.role);
      db.prepare('INSERT INTO school_invites VALUES(?,?,?,?)').run(hash(token),room,body.role,Date.now()+86400000);
      return json(200,{token});
    }
    if(path==='/api/school/post'){
      if(typeof body.data!=='string'||body.data.length>24000||!/^[A-Za-z0-9+/=]+$/.test(body.data))fail(400,'Invalid entry');
      publish.run(room,body.data,owner,Date.now());
      return json(200,{});
    }
    fail(404,'Unknown operation');
  };
}
