import { schoolRoutes } from "./school.mjs";
import {readFileSync,writeFileSync} from "node:fs";
import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, createHash, timingSafeEqual, randomUUID, scrypt } from 'node:crypto';
import { promisify } from 'node:util';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const directory = process.env.KINZO_DATA || resolve(root, 'private-data');
await mkdir(directory, {recursive:true});
const db = new DatabaseSync(resolve(directory,'accounts.sqlite'));
db.exec(`CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, handle TEXT UNIQUE, role TEXT, salt TEXT, verifier BLOB);
CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY, owner TEXT, expires INTEGER);
CREATE TABLE IF NOT EXISTS records(owner TEXT, label TEXT, ciphertext TEXT, PRIMARY KEY(owner,label));`);
const school = schoolRoutes(db);
const inviteFile=resolve(directory,"admin-invite.txt");
try {writeFileSync(inviteFile,randomBytes(24).toString("hex"),{flag:"wx",mode:0o600})}
catch(e){if(e.code!=="EEXIST")throw e}
if(!db.prepare("PRAGMA table_info(users)").all().some(c=>c.name==="displayName"))db.exec("ALTER TABLE users ADD COLUMN displayName TEXT");
const port = Number(process.env.KINZO_PORT || 4177);
const origin = 'http://127.0.0.1:'+port;
const tokens = new Map();
const derive = promisify(scrypt);
const hash = value => createHash('sha256').update(value).digest('hex');

const dist = resolve(root,'dist');
const fail = (status,message) => {throw Object.assign(new Error(message),{status})};
http.createServer(async(req,res)=>{
  const json=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(value))};
  res.setHeader('Cache-Control','no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'");
  try{
    if(req.headers.host!==new URL(origin).host)fail(403,'Invalid host');
    const path=new URL(req.url,origin).pathname;
    if(!path.startsWith('/api/')){
      if(req.method!=='GET')fail(405,'Method unavailable');
      const file=resolve(dist,'.'+decodeURIComponent(path==='/'?'/index.html':path));
      if(!file.startsWith(dist+sep))fail(404,'Missing file');
      const content=await readFile(file).catch(()=>fail(404,'Missing file'));
      res.setHeader('Content-Type',({'.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.svg':'image/svg+xml'})[extname(file)]||'application/octet-stream');
      return res.end(content);
    }
    if(req.method!=='POST'||req.headers.origin!==origin||req.headers['content-type']!=='application/json')fail(403,'Request rejected');
    const chunks=[];let length=0;
    for await(const chunk of req){length+=chunk.length;if(length>2_000_000)fail(413,'Record too large');chunks.push(chunk)}
    let body;try{body=JSON.parse(Buffer.concat(chunks).toString())}catch{fail(400,'Invalid JSON')}
    if(!body||typeof body!=='object')fail(400,'Invalid request');
    const now=Date.now();
    const slot = req.headers['x-kinzo-role'];
    if (slot && !['admin','child','parent'].includes(slot)) fail(400,'Invalid role');
    const cookie = slot ? 'kinzo_session_'+slot : 'kinzo_session';
    const token=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookie+'='))?.slice(cookie.length+1)||'';
    const session=db.prepare('SELECT owner FROM sessions WHERE hash=? AND expires>?').get(hash(token),now);
    if(path==='/api/register'||path==='/api/login'){
      const {handle,proof,role}=body;
      if(slot && slot!==role) fail(400,'Invalid sign-in role');
      if(!( /^[a-z0-9_.-]{3,48}$/.test(handle) || /^[^\s@]{1,64}@[^\s@]{1,128}\.[a-z]{2,24}$/.test(handle) )||typeof handle!=='string'||typeof proof!=='string'||!/^[0-9a-f]{64}$/.test(proof))fail(400,'Invalid account details');
      const attempts=(tokens.get(req.socket.remoteAddress)||[]).filter(t=>now-t<60000);
      if(attempts.length>=15)fail(429,'Please try again in one minute');
      attempts.push(now);tokens.set(req.socket.remoteAddress,attempts);
      let user=db.prepare('SELECT * FROM users WHERE handle=?').get(handle);
      if(path==='/api/register'){
        if(role==="admin" && (typeof body.invite!=="string"||!timingSafeEqual(createHash("sha256").update(body.invite).digest(),createHash("sha256").update(readFileSync(inviteFile,"utf8").trim()).digest())))fail(403,"A valid administrator invitation is required");
        if(!['child','parent','admin'].includes(role))fail(400,'Invalid role');
        const salt=randomBytes(16).toString('hex');
        const verifier=await derive(proof,salt,32);
        const id=randomUUID();
        const result=db.prepare('INSERT OR IGNORE INTO users(id,handle,role,salt,verifier,displayName) VALUES(?,?,?,?,?,?)').run(id,handle,role,salt,verifier,String(body.fullName||handle).trim().slice(0,100));
        if(!result.changes)fail(409,'Choose another username');
        user={id,handle,role,displayName:String(body.fullName||handle).trim().slice(0,100)};
      }else{
        const derived=await derive(proof,user?.salt||'unregistered-account',32);
        if(!user||!timingSafeEqual(derived,user.verifier))fail(401,'Incorrect username or password');
      }
      if(role && role!==user.role)fail(403,"Choose the role associated with this account");
      const next=randomBytes(32).toString('hex');
      db.prepare('DELETE FROM sessions WHERE hash=? OR expires<=?').run(hash(token),now);
      db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(hash(next),user.id,now+8*3600000);
      res.setHeader('Set-Cookie',cookie+'='+next+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800');
      return json(200,{id:user.id,name:user.displayName||user.handle,role:user.role});
    }
    if(!session)fail(401,'Please sign in again');
    if(req.headers["x-kinzo-account"] && req.headers["x-kinzo-account"]!==session.owner)fail(409,"Account changed in another tab. Sign in again.");
    if(path.startsWith('/api/school/'))return school(path,body,session.owner,json,fail);
    if(path==='/api/logout'){
      db.prepare('DELETE FROM sessions WHERE hash=?').run(hash(token));
      res.setHeader('Set-Cookie',cookie+'=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0');
      return json(200,{});
    }
    if(body.owner!==session.owner)fail(403,'Account mismatch');
    if(path==='/api/read')return json(200,db.prepare('SELECT label,ciphertext FROM records WHERE owner=?').all(session.owner));
    if(path!=='/api/write')fail(404,'Unknown operation');
    if(typeof body.label!=='string'||body.label.length>256||!body.label.length)fail(400,'Invalid record');
    if(body.ciphertext===null)db.prepare('DELETE FROM records WHERE owner=? AND label=?').run(session.owner,body.label);
    else{
      if(typeof body.ciphertext!=='string'||!/^[A-Za-z0-9+/=]+$/.test(body.ciphertext))fail(400,'Invalid encrypted record');
      db.prepare('INSERT OR REPLACE INTO records VALUES(?,?,?)').run(session.owner,body.label,body.ciphertext);
    }
    json(200,{});
  }catch(e){json(e.status||500,{error:e.status?e.message:'Request failed'})}
}).listen(port,'127.0.0.1',()=>console.log('Kinzo running at '+origin));
