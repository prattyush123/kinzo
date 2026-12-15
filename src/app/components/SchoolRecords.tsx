import {localDate} from "../data/academic.mjs";
import {joinFamily} from "../../auth/family";
import { useState,useEffect } from "react";
import { accountStore, currentProfile, api, write, type Profile } from "../../auth/account";
import { seal,open } from "../../auth/crypto.mjs";

type Room={room:string,key:string,name:string,demoId?:string,email?:string,classSection?:string,rollNumber?:string};
const categories=["Marks","Subject details","Attendance","Assignment","Notice","Activity","Report card","Study plan","Discipline"];
const keyOf=(r:Room)=>crypto.subtle.importKey("raw",Uint8Array.from(atob(r.key),c=>c.charCodeAt(0)),"AES-GCM",false,["encrypt","decrypt"]);
export const linkedStudents=():Room[]=>JSON.parse(accountStore.getItem("school-rooms")||"[]");
type Publication={id:string,category:string,title:string,details:string,extra?:object,task?:string};
export async function publishBatch(items:Publication[]){
 const rooms=new Map(linkedStudents().map(r=>[r.room,r]));
 const date=localDate();
 const entries=await Promise.all(items.map(async ({id,category,title,details,extra,task})=>{
   const room=rooms.get(id);
   if(!room)throw Error("Student is not linked");
   const data=await seal(await keyOf(room),id,"entry",JSON.stringify({category,title,details,date,...extra}));
   return {room:id,data,task};
 }));
 await api("school/batch",{entries});
 window.dispatchEvent(new Event("kinzo-school-published"));
}
export function publishSchoolRecord(id:string,category:string,title:string,details:string,extra={}){
 return publishBatch([{id,category,title,details,extra}]);
}
export async function schoolAttendance(date:string){
 const groups=await Promise.all(linkedStudents().map(async room=>{
 const rows=await api("school/read",{room:room.room});
 const key=await keyOf(room);
 for(const row of rows){const entry=JSON.parse(await open(key,room.room,"entry",row.data));if(entry.category==="Attendance"&&entry.date===date&&entry.status)return {student_id:room.room,...entry}}
 return null;
 }));return groups.filter(Boolean);
}
export function SchoolRecords({profile,expanded=false,category=""}:{profile:Profile,expanded?:boolean,category?:string}){
 const admin=profile.role==="admin";
 const [rooms,setRooms]=useState<Room[]>(()=>JSON.parse(accountStore.getItem("school-rooms")||"[]"));
 const [index,choose]=useState(0),[show,toggle]=useState(admin||expanded||rooms.length>0),[inv,setInv]=useState(""),[message,msg]=useState(""),[busy,lock]=useState(false);
 const [loaded,setLoaded]=useState(false);
 const [rows,list]=useState<any[]>([]);
 useEffect(()=>{const sync=()=>setRooms(linkedStudents());window.addEventListener("kinzo-roster",sync);return()=>window.removeEventListener("kinzo-roster",sync)},[]);
 const r=rooms[index];
 async function run(f:()=>Promise<void>){if(busy)return;lock(true);msg("");try{await f()}catch(e){msg(e instanceof Error?e.message:"Request failed")}finally{lock(false)}}
 async function remember(room:Room){const updated=[...rooms.filter(x=>x.room!==room.room),room];await write("school-rooms",JSON.stringify(updated));setRooms(updated);window.dispatchEvent(new Event("kinzo-roster"));choose(updated.length-1);setInv("")}
 useEffect(()=>{
   if(!show||!r)return;
   let current=true, loading=false, after=0;
   list([]);setLoaded(false);
   const key=keyOf(r);
   async function load(){
     if(loading)return;
     loading=true;
     try{
       const data=await api("school/read",{room:r.room,after});
       const decrypted=await Promise.all(data.map(async(row:any)=>({...JSON.parse(await open(await key,r.room,"entry",row.data)),id:row.id})));
       if(current){
         if(decrypted.length){after=decrypted[0].id;list(previous=>[...decrypted,...previous])}
         setLoaded(true);
       }
     }catch(e){if(current)msg(e instanceof Error?e.message:"Could not load records")}
     finally{loading=false}
   }
   load();
   const timer=setInterval(load,1500);
   window.addEventListener("kinzo-school-published",load);
   return ()=>{current=false;clearInterval(timer);window.removeEventListener("kinzo-school-published",load)};
 },[r,show]);
 const style="rounded-lg border p-2";
 return <section className="kinzo-family-records max-w-3xl mx-auto p-3 bg-white text-slate-800">
 <button className="font-bold text-teal-800" aria-expanded={show} onClick={()=>toggle(!show)}>School records {show?"▴":"▾"}</button>
 {show&&<div className="grid gap-3 pt-3">{!r&&<p>{admin?"Create a student record to enter marks and attendance.":"Enter the invitation from your school to see published records."}</p>}
 <form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const input=String(new FormData(form).get("input")).trim();run(async()=>{
   if(admin){const room={name:input,room:crypto.randomUUID(),key:btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))))};await api("school/create",{room:room.room});await remember(room)}
   else{await joinFamily(input);setRooms(linkedStudents());choose(linkedStudents().length-1)}form.reset()
 })}}><input className={style} name="input" aria-label={admin?"Student name":"School invitation"} required placeholder={admin?"Student name":"Paste your school invitation"}/><button disabled={busy}>{admin?"Create student record":"Link record"}</button></form>
 {r&&<><select aria-label="Student record" className={style} value={index} onChange={e=>{choose(Number(e.target.value));setInv("")}}>{rooms.map((x,i)=><option key={x.room} value={i}>{x.name}</option>)}</select>
 {admin&&<button disabled={busy} onClick={()=>run(async()=>{
 const {sampleEntries}=await import("../data/sampleEntries");const key=await keyOf(r);
 const entries=await Promise.all(sampleEntries().map(x=>seal(key,r.room,"entry",JSON.stringify(x))));
 const response=await api("school/import",{room:r.room,entries});
 window.dispatchEvent(new Event("kinzo-school-published"));msg(response.count?"Exhibition examples linked":"Examples already linked");
 })}>Link exhibition sample data</button>}
 {rows.some(x=>x.sample)&&<details><summary>Exhibition examples ({rows.filter(x=>x.sample).length})</summary><div className="max-h-96 overflow-auto">{rows.filter(x=>x.sample&&(!category||admin||category.split("|").includes(x.category))).map(x=><details key={x.id}><summary>{x.category} · {x.title}</summary><p className="whitespace-pre-wrap">{x.details}</p></details>)}</div></details>}
 {admin&&<><div className="flex gap-4">{["child","parent"].map(role=><button key={role} disabled={busy} onClick={()=>run(async()=>{const {token}=await api("school/invite",{room:r.room,role});setInv([r.room,token,r.key].join("."))})}>Invite {role}</button>)}</div>
 {inv&&<label>Share privately with the intended recipient<input aria-label="Invitation code" className={style+" w-full"} readOnly value={inv} onFocus={e=>e.target.select()}/></label>}
 <form className="grid gap-2" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const data=new FormData(form);
 run(async()=>{const entry={category:data.get("category"),title:String(data.get("title")).trim(),details:String(data.get("details")).trim(),date:new Date().toISOString().slice(0,10)};if(!entry.title||!entry.details)throw Error("Enter a title and details");
 await api("school/post",{room:r.room,data:await seal(await keyOf(r),r.room,"entry",JSON.stringify(entry))});form.reset();window.dispatchEvent(new Event("kinzo-school-published"));msg("Published")})}}>
 <select className={style} name="category" defaultValue={category||"Marks"} aria-label="Record type">{categories.map(x=><option key={x}>{x}</option>)}</select>
 <input className={style} name="title" placeholder="Subject or title" maxLength={120} required/><textarea className={style} name="details" placeholder="Score, attendance status or details" maxLength={3000} required/><button disabled={busy} className="bg-teal-800 text-white rounded-lg p-2">Publish record</button></form></>}
 {!loaded ? <p>Loading records...</p> : !rows.length && <p>No published records yet.</p>}<ul>{rows.filter(x=>!x.sample&&(admin||!category||category.split("|").includes(x.category))).map(x=><li className="border-b py-2" key={x.id}><small>{x.category} · {x.date}</small><h3 className="font-bold">{x.title}</h3><p className="whitespace-pre-wrap">{x.details}</p></li>)}</ul></>}
 {message&&<p role="status">{message}</p>}</div>}</section>
}

export function linkedRecords(category:string,onBack:()=>void){
 const profile=currentProfile();
 if(!profile||!JSON.parse(accountStore.getItem("school-rooms")||"[]").length)return null;
 return <main className="p-4"><button onClick={onBack}>Back</button>{category.includes("Report card")&&<button className="ml-4 print:hidden" onClick={()=>window.print()}>Print / Save PDF</button>}<SchoolRecords profile={profile} expanded category={category}/></main>;
}
