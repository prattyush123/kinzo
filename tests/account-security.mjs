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


