import {keys,seal,open} from "./crypto.mjs";
const network=window.fetch.bind(window);
export type Profile={handle?:string;id:string;name:string;role:"parent"|"child"|"admin"};
let active: {profile:Profile;key:CryptoKey}|null=null;
const cache=new Map<string,string>();
let pending=Promise.resolve();
let saveError=false;
export async function api(route:string,body:unknown,slot=active?.profile.role as string|undefined){
  const response=await network("/api/"+route,{method:"POST",headers:{"Content-Type":"application/json",...(slot?{"X-Kinzo-Role":slot,...(active&&route!=="login"&&route!=="register"&&route!=="read"?{"X-Kinzo-Account":active.profile.id}:{})}:{})},body:JSON.stringify(body)});
  const data=await response.json();
  if(!response.ok){
    if(response.status===403&&data.error==="Student record access denied"&&active&&active.profile.role!=="child"){
      const rooms=JSON.parse(cache.get("school-rooms")||"[]");
      const remaining=rooms.filter((r:any)=>r.room!==(body as any).room);
      if(remaining.length<rooms.length){
        await write("school-rooms",JSON.stringify(remaining));
        location.reload();
      }
    }
    throw new Error(data.error||"Request failed");
  }
  return data;
}
export async function signIn(handle:string,password:string,register:boolean,role:string,fullName="",invite=""){
  handle=handle.trim().toLowerCase();
  const {proof,key,studentCode,schoolKey}=await keys(handle,password);
  const profile:Profile=await api(register?"register":"login",{handle,proof,role,fullName,invite},role);
  profile.handle=handle;
  const rows=await api("read",{owner:profile.id},profile.role);
  const values=await Promise.all(rows.map(async(row:any)=>[row.label,await open(key,profile.id,row.label,row.ciphertext)] as const));
  cache.clear();
  for(const [label,value] of values)cache.set(label,value);
  active={key,profile};
  cache.set("kinzo_current_user",JSON.stringify({...profile,email:handle}));
  if(profile.role==="child"){
    const rooms=JSON.parse(cache.get("school-rooms")||"[]");
    const room=rooms[0]||{room:profile.id,key:schoolKey,name:profile.name};
    const {lookup,wrap}=await connectionKeys(studentCode);
    const envelope=await seal(wrap,lookup,"school-room",JSON.stringify(room));
    await api("school/student-code",{room:room.room,lookup,envelope});
    if(!rooms.length)await write("school-rooms",JSON.stringify([room]));
    cache.set("student-code",studentCode.match(/.{1,6}/g).join("-"));
  }else{
    const rooms=JSON.parse(cache.get("school-rooms")||"[]");
    if(rooms.length){
      const allowed=new Set(await api("school/memberships",{}));
      const linked=rooms.filter((r:any)=>allowed.has(r.room));
      if(linked.length!==rooms.length)await write("school-rooms",JSON.stringify(linked));
    }
  }
  return profile;
}
export function write(label:string,value:string|null){
  const account=active;
  if(!account)throw new Error("Account locked");
  if(value===null)cache.delete(label);else cache.set(label,value);
  const operation=pending.then(async()=>{
    const owner=account.profile.id;
    const ciphertext=value===null?null:await seal(account.key,owner,label,value);
    await api("write",{owner,label,ciphertext});
  });
  pending=operation.catch(()=>{saveError=true;window.dispatchEvent(new Event("kinzo-save-failed"))});
  return operation;
}
export const accountStore={
  getItem:(key:string)=>cache.get(key)??null,
  setItem:(key:string,value:string)=>{void write(key,value)},
  removeItem:(key:string)=>{void write(key,null)}
};
export async function logout(){
  await pending;
  await api("logout",{});
  active=null;cache.clear();location.replace("/");
}
export async function localKV({action,key,value}:{action:string,key:string,value?:unknown}){
  if(!active)throw Error("Sign in to access account records");
  const label="kv/"+key;
  if(action==="get")return Response.json({value:JSON.parse(cache.get(label)??"null")});
  if(action==="set")await write(label,JSON.stringify(value));
  else if(action==="del")await write(label,null);
  else throw Error("Unsupported record action");
  return Response.json({success:true});
}
window.addEventListener("beforeunload",event=>{if(saveError)event.preventDefault()});

export const currentProfile = () => active?.profile;

async function connectionKeys(code:string){
 const normalized=code.replace(/[\s-]/g,"").toUpperCase();
 if(!/^[0-9A-F]{24}$/.test(normalized))throw Error("Enter the student code from Kinzo Home or Profile.");
 const digest=(prefix:string)=>crypto.subtle.digest("SHA-256",new TextEncoder().encode(prefix+normalized));
 const lookup=Array.from(new Uint8Array(await digest("Kinzo lookup/")),x=>x.toString(16).padStart(2,"0")).join("");
 const wrap=await crypto.subtle.importKey("raw",await digest("Kinzo wrap/"),"AES-GCM",false,["decrypt","encrypt"]);
 return {lookup,wrap};
}
export async function connectStudent(code:string,classSection:string,rollNumber:string){
 const {lookup,wrap}=await connectionKeys(code);
 const response=await api(currentProfile()?.role==="parent"?"school/connect-parent":"school/connect-student",{lookup});
 const entry=JSON.parse(await open(wrap,lookup,"school-room",response.envelope));
 const rooms=JSON.parse(cache.get("school-rooms")||"[]");
 const previous=rooms.find((r:any)=>r.room===entry.room);
 const student={...previous,...entry,name:response.name,email:response.email,classSection:classSection||previous?.classSection,rollNumber:rollNumber||previous?.rollNumber};
 await write("school-rooms",JSON.stringify([...rooms.filter((r:any)=>r.room!==entry.room),student]));
 window.dispatchEvent(new Event("kinzo-roster"));
 return student;
}
