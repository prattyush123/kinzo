import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';import {join} from 'node:path';
import {keys,seal,open} from '../src/auth/crypto.mjs';
const directory=await mkdtemp(join(tmpdir(),'kinzo-security-'));
const server=spawn(process.execPath,['server.mjs'],{cwd:new URL('../',import.meta.url),env:{...process.env,KINZO_PORT:'4198',KINZO_DATA:directory},stdio:['ignore','pipe','inherit']});
const origin='http://127.0.0.1:4198';
try{
 await new Promise((ok,no)=>{server.stdout.once('data',ok);server.once('exit',no)});
 const api=(path,body={},cookie='',site=origin)=>fetch(origin+'/api/'+path,{method:'POST',headers:{'Content-Type':'application/json',origin:site,cookie},body:JSON.stringify(body)});
 const a=await keys('student.a','secure test passphrase 1'),b=await keys('student.b','secure test passphrase 2');
 async function register(handle,proof){const r=await api('register',{handle,proof,role:'child'});assert.equal(r.status,200);const h=r.headers.get('set-cookie');assert.match(h,/HttpOnly/);return {owner:(await r.json()).id,cookie:h.split(';')[0]}}
 const alice=await register('student.a',a.proof),bob=await register('student.b',b.proof);
 // A stale tab must not read or end the other account's new session.
 for(const path of ["school/memberships","logout"]){
   const response=await fetch(origin+"/api/"+path,{method:"POST",headers:{
     "Content-Type":"application/json",origin,cookie:bob.cookie,"X-Kinzo-Account":alice.owner},body:"{}"});
   assert.equal(response.status,409);
 }
 assert.equal((await api("read",{owner:bob.owner},bob.cookie)).status,200);
 const room=crypto.randomUUID(), alertId=crypto.randomUUID();
 const make=async(handle,role,extra={})=>{const r=await api("register",{handle,role,proof:a.proof,...extra});assert.equal(r.status,200);return r.headers.get("set-cookie").split(";")[0]};
 const admin=await make("school.admin","admin",{invite:(await readFile(join(directory,"admin-invite.txt"),"utf8")).trim()});
 const parent=await make("family.parent","parent");
 assert.equal((await api("school/create",{room},admin)).status,200);
 for(const [role,cookie] of [["child",alice.cookie],["parent",parent]]){
   const {token}=await(await api("school/invite",{room,role},admin)).json();
   assert.equal((await api("school/join",{room,token},cookie)).status,200);
 }
 const data=await seal(a.key,room,"entry","example");
 const batch=entries=>api("school/batch",{entries},admin);
 assert.equal((await batch([{room,data},{room:crypto.randomUUID(),data}])).status,403);
 assert.equal((await batch([{room,data},{room,data:""}])).status,400);
 assert.deepEqual(await (await api("school/read",{room},alice.cookie)).json(),[]);
 assert.equal((await api("school/batch",{entries:[{room,data}]},parent)).status,403);
 assert.equal((await batch([{room,data},{room,data}])).status,200);
 for(const cookie of [parent,alice.cookie])assert.equal((await (await api("school/read",{room},cookie)).json()).length,2);
 console.log("PASS: all-or-nothing batch, permission checks and linked readers");
 const task=crypto.randomUUID();
 assert.equal((await batch([{room,data,task}])).status,200);
 const answer=await seal(a.key,room,"work/"+task,"private answer");
 const attachment=await seal(a.key,room,"file/"+task,"file content");
 const work={room,task,answer,attachment};
 for(const c of [parent,bob.cookie,admin])assert.equal((await api("school/submit",work,c)).status,403);
 assert.equal((await api("school/submit",{...work,task:crypto.randomUUID()},alice.cookie)).status,409);
 assert.equal((await api("school/submit",work,alice.cookie)).status,200);
 assert.equal((await api("school/submit",work,alice.cookie)).status,409);
 assert.equal((await api("school/attachment",{room,task},parent)).status,403);
 assert.equal((await api("school/submissions",{task},alice.cookie)).status,403);
 assert.deepEqual(await(await api("school/task-counts",{},admin)).json(),{[task]:1});
 assert.equal((await api("school/task-counts",{},parent)).status,403);
 const submissions=await(await api("school/submissions",{task},admin)).json();
 assert.equal(submissions.length,1);
 assert.equal(await open(a.key,room,"work/"+task,submissions[0].answer),"private answer");
 assert.equal((await(await api("school/attachment",{room,task},admin)).json()).attachment,attachment);
 assert.equal((await(await api("school/my-work",{room},alice.cookie)).json())[0].task,task);
 console.log("PASS: encrypted submission, attachment, duplicate prevention, role and membership checks");
 const alertPayload=await seal(a.key,room,"sos/"+alertId,"test emergency");
 assert.equal((await api("school/sos-trigger",{room,id:alertId,data:alertPayload},alice.cookie)).status,200);
 assert.equal((await api("school/sos-status",{room},bob.cookie)).status,403);
 assert.equal((await api("school/sos-status",{room},admin)).status,403);
 assert.equal((await api("school/sos-resolve",{room,id:alertId},alice.cookie)).status,403);
 assert.equal((await api("school/sos-resolve",{room,id:crypto.randomUUID()},parent)).status,409);
 const status=await(await api("school/sos-status",{room},parent)).json();
 assert.equal(await open(a.key,room,"sos/"+status.id,status.data),"test emergency");
 assert.equal((await api("school/sos-resolve",{room,id:alertId},parent)).status,200);
 assert.deepEqual(await(await api("school/sos-status",{room},parent)).json(),{});
 console.log("PASS: linked family SOS trigger/read/resolve, stale resolution, unrelated user and admin denial");
 const lookup=crypto.randomUUID().replaceAll("-","").repeat(2);
 assert.equal((await api("school/student-code",{room,lookup,envelope:data},alice.cookie)).status,200);
 const otherParent=await make("other.parent","parent");
 for(const cookie of [parent,parent])assert.equal((await api("school/connect-parent",{lookup},cookie)).status,200);
 assert.equal((await api("school/connect-parent",{lookup},otherParent)).status,409);
 assert.equal((await api("school/connect-parent",{lookup:"bad"},otherParent)).status,404);
 assert.equal((await api("school/connect-parent",{lookup},admin)).status,403);
 const nonce=crypto.randomUUID();
 const msg={room,data,nonce};
 for(let n=0;n<2;n++)assert.equal((await api("school/chat",msg,alice.cookie)).status,200);
 assert.equal((await(await api("school/chat",{room},parent)).json()).length,1);
 assert.equal((await api("school/chat",{room},bob.cookie)).status,403);
 for(const kind of ["health","position","focus"]){
   const record={room,kind,data,version:0};
   assert.equal((await api("school/family-info",record,alice.cookie)).status,200);
   assert.equal((await api("school/family-info",record,alice.cookie)).status,409);
   assert.equal((await api("school/family-info",record,parent)).status,403);
   assert.equal((await api("school/family-info",{room,kind},admin)).status,403);
   assert.equal((await(await api("school/family-info",{room,kind},parent)).json()).data,data);
 }
 const links=await(await api("school/links",{room},alice.cookie)).json();
 const target=links.find(l=>l.role==="parent").owner;
 assert.deepEqual(await (await api("school/memberships",{},parent)).json(),[room]);
 assert.equal((await api("school/revoke",{room,role:"parent",target},alice.cookie)).status,200);
 assert.equal((await api("school/connect-parent",{lookup},parent)).status,403);
 assert.equal((await api("school/read",{room},parent)).status,403);
 assert.equal((await api("school/chat",{room},parent)).status,403);
 assert.deepEqual(await (await api("school/memberships",{},parent)).json(),[]);
 console.log("PASS: duplicate, incorrect and occupied links, family privacy, message retries and revoked access");
 const label='learning',secret='private learning result',ciphertext=await seal(a.key,alice.owner,label,secret);
 assert.equal((await api('write',{owner:alice.owner,label,ciphertext},alice.cookie)).status,200);
 assert.equal((await api('read',{owner:alice.owner})).status,401);
 for(const path of ['read','write'])assert.equal((await api(path,{owner:alice.owner,label,ciphertext:null},bob.cookie)).status,403);
 assert.deepEqual(await (await api('read',{owner:bob.owner},bob.cookie)).json(),[]);
 assert.equal((await api('write',{owner:alice.owner,label,ciphertext:null},alice.cookie,'https://example.org')).status,403);
 assert.equal((await api('register',{handle:'admin.test',role:'admin',proof:a.proof})).status,403);
 assert.equal((await api('login',{handle:'student.a',proof:b.proof})).status,401);
 const result=await(await api('read',{owner:alice.owner},alice.cookie)).json();
 assert.equal(await open(a.key,alice.owner,label,result[0].ciphertext),secret);
 await assert.rejects(open(b.key,alice.owner,label,ciphertext));
 await assert.rejects(open(a.key,alice.owner,'other',ciphertext));
 const bad=Buffer.from(ciphertext,'base64');bad[13]^=1;await assert.rejects(open(a.key,alice.owner,label,bad.toString('base64')));
 assert.ok(!(await readFile(join(directory,'accounts.sqlite'))).includes(Buffer.from(secret)));
 assert.equal((await api('logout',{},alice.cookie)).status,200);
 assert.equal((await api('read',{owner:alice.owner},alice.cookie)).status,401);
 const login=await api('login',{handle:'student.a',proof:a.proof});assert.equal(login.status,200);
 console.log('PASS: registration, login, bad credentials, admin rejection, session cookie, anonymous and cross-account denial, CSRF, encrypted round trip, database plaintext check, wrong key, record substitution, tamper detection and logout invalidation.');
}finally{server.kill()}
