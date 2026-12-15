import type {Profile} from "./account";
import {accountStore,api,currentProfile,write,connectStudent} from "./account";
import {open,seal} from "./crypto.mjs";
type Room={room:string,key:string,name:string};
export const familyRooms=():Room[]=>JSON.parse(accountStore.getItem("school-rooms")||"[]");
export const keyFor=(room:Room)=>crypto.subtle.importKey("raw",Uint8Array.from(atob(room.key),c=>c.charCodeAt(0)),"AES-GCM",false,["encrypt","decrypt"]);
export async function joinFamily(input:string){
 if(!input.includes(".")){await connectStudent(input,"","");return familyRooms().at(-1)!.name}
 const [room,token,key]=input.trim().split(".");
 const entry={room,token,key,name:"Linked student"};
 await keyFor(entry);
 await api("school/join",{room,token});
 const identity=await api("school/child",{room});
 const rooms=familyRooms();entry.name=identity.name||entry.name;
 await write("school-rooms",JSON.stringify([...rooms.filter(r=>r.room!==room),{room,key,name:entry.name}]));
 window.dispatchEvent(new Event("kinzo-roster"));
 return entry.name;
}
export async function triggerSOS(){
 const rooms=familyRooms();
 if(!rooms.length)throw Error("Link a parent before sending an alert.");
 const results=await Promise.allSettled(rooms.map(async r=>{
  const id=crypto.randomUUID();
  const payload={childName:currentProfile()?.name,timestamp:new Date().toISOString()};
  const data=await seal(await keyFor(r),r.room,"sos/"+id,JSON.stringify(payload));
  return api("school/sos-trigger",{room:r.room,id,data});
 }));
 if(!results.some(r=>r.status==="fulfilled"))throw Error("No alert sent. Check your connection and parent link.");
}
export async function currentSOS(){
 for(const r of familyRooms()){
  const row=await api("school/sos-status",{room:r.room});
  if(row.id)return {...JSON.parse(await open(await keyFor(r),r.room,"sos/"+row.id,row.data)),active:true,id:row.id,room:r.room};
 }
 return {active:false};
}
export const resolveSOS=(s:{room:string,id:string})=>api("school/sos-resolve",{room:s.room,id:s.id});
const feeds=new WeakMap<Profile,Map<string,{after:number,items:any[]}>>();
export async function schoolNotifications(){
 const user=currentProfile();if(!user)return [];
 let cache=feeds.get(user);if(!cache){cache=new Map();feeds.set(user,cache)}

 const lists=await Promise.all(familyRooms().map(async r=>{
  const feed=cache!.get(r.room)||{after:0,items:[]};
  const records=await api("school/read",{room:r.room,after:feed.after});if(!records.length)return feed.items;
  const key=await keyFor(r);
  const fresh=await Promise.all(records.map(async(row:any)=>{
   const entry=JSON.parse(await open(key,r.room,"entry",row.data));
   if(entry.sample)return null;
   return {id:row.id,type:entry.category==="Attendance"?"attendance":entry.category==="Discipline"?"system":"academic",student:r.name,title:entry.title,desc:entry.details,time:entry.date,iconName:"BookOpen",color:"text-indigo-700",bg:"bg-indigo-50"};
  }));
  feed.items=[...fresh.filter(Boolean),...feed.items].slice(0,50);feed.after=records[0].id;cache!.set(r.room,feed);return feed.items;
 }));
 return lists.flat().filter(Boolean).sort((a,b)=>b.id-a.id).slice(0,50);
}

let pendingLearning=Promise.resolve();
export function shareLearning(subjects:unknown){
 if(currentProfile()?.role!=="child")return Promise.resolve();
 const rooms=familyRooms();
 const value=JSON.stringify({subjects,reflection:accountStore.getItem("learning-reflection")||""});
 const job=pendingLearning.then(()=>Promise.all(rooms.map(async r=>{
   const data=await seal(await keyFor(r),r.room,"learning",value);
   await api("school/learning-write",{room:r.room,data});
 }))).then(()=>{});
 pendingLearning=job.catch(()=>window.dispatchEvent(new Event("kinzo-save-failed"))).then(()=>{});
 return job;
}
export async function readLearning(r:Room,version:number){
 const row=await api("school/learning-read",{room:r.room,version});
 return row.data?{version:row.version,value:JSON.parse(await open(await keyFor(r),r.room,"learning",row.data))}:null;
}
export async function readSchoolUpdates(r:Room,after:number){
 const rows=await api("school/read",{room:r.room,after});if(!rows.length)return [];
 const key=await keyFor(r);
 return Promise.all(rows.map(async(x:any)=>({...JSON.parse(await open(key,r.room,"entry",x.data)),id:x.id})));
}
