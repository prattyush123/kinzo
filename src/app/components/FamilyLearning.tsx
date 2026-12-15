import {useEffect,useState} from "react";
import {familyRooms,joinFamily,readLearning,readSchoolUpdates} from "../../auth/family";
import type {Subject} from "../data/courseData";
import {currentRecords,localDate,monthSummary} from "../data/academic.mjs";
export function FamilyLearning({parent=false,erp=false}:{parent?:boolean,erp?:boolean}){
 const [rooms,setRooms]=useState(familyRooms),[selected,select]=useState(""),[code,input]=useState(""),[busy,lock]=useState(false),[error,setError]=useState("");
 const [syncError,setSyncError]=useState("");
 const [records,setRecords]=useState<any[]>([]),[progress,setProgress]=useState<{subjects:Subject[],reflection?:string}|null>(null);
 const room=rooms.find(r=>r.room===selected)||rooms[0];
 useEffect(()=>{const sync=()=>setRooms(familyRooms());window.addEventListener("kinzo-roster",sync);return()=>window.removeEventListener("kinzo-roster",sync)},[]);
 useEffect(()=>{
   let live=true,pending=false,after=0,version=0;setSyncError("");setRecords([]);setProgress(null);setError("");
   if(!room)return;
   async function update(){
    if(pending)return;pending=true;
    try{
     const [rows,snapshot]=await Promise.all([readSchoolUpdates(room!,after),parent?readLearning(room!,version):null]);
     if(!live)return;
     setSyncError("");if(rows.length){after=rows[0].id;setRecords(prev=>currentRecords([...rows,...prev]))}
     if(snapshot){version=snapshot.version;setProgress(snapshot.value)}
    }catch(e){if(live)setSyncError("Updates paused. Retrying…")}
    finally{pending=false}
   }
   update();const timer=setInterval(update,1500);return()=>{live=false;clearInterval(timer)};
 },[room?.room,parent]);
 const attendance=monthSummary(records,localDate().slice(0,7));
 const lessons=progress?.subjects.flatMap(s=>s.courses.flatMap(c=>c.lessons))||[];
 const done=lessons.filter(l=>l.completed).length;
 const [filter,setFilter]=useState("");
 const visible=records.filter(x=>erp||["Marks","Subject details","Assignment","Study plan","Report card"].includes(x.category));
 return <section className="max-w-3xl mx-auto my-4 px-4"><div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-sm space-y-4">
 <h2 className="font-bold text-xl text-slate-800">{erp?"Academic ERP":parent?"Learning progress":"School learning updates"}</h2>
 {parent&&<details open={!rooms.length||undefined}><summary className="cursor-pointer text-teal-800 font-semibold">Connect a child</summary><form className="flex flex-wrap gap-2 py-3" onSubmit={async e=>{e.preventDefault();lock(true);setError("");try{await joinFamily(code);const next=familyRooms();setFilter("");select(next[next.length-1].room);input("")}catch(e){setError(e instanceof Error?e.message:"Connection failed")}finally{lock(false)}}}><input aria-label="Student connection code" className="min-w-0 flex-1 rounded-xl border px-3 py-2" placeholder="Student code from Home or Profile" value={code} required onChange={e=>input(e.target.value)}/><button disabled={busy} className="rounded-xl bg-teal-800 px-4 py-2 text-white">Connect child</button></form></details>}
 {rooms.length>1&&<select aria-label="Choose student" value={room?.room} className="w-full rounded-xl border p-3" onChange={e=>{setFilter("");select(e.target.value)}}>{rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}</select>}
 {syncError&&<p role="status">{syncError}</p>}{error&&<p role="alert">{error}</p>}
 {room&&<>{parent&&<h3 className="text-lg font-semibold">{room.name}</h3>}
 {parent&&progress&&<div className="rounded-2xl bg-gradient-to-r from-sky-50 to-emerald-50 p-4">
 <p className="font-semibold text-teal-900">Lessons completed</p>
 <strong className="text-2xl text-slate-800">{done} of {lessons.length}</strong>
 <div className="mt-2 h-2 rounded-full bg-white"><div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500" style={{width:(lessons.length?100*done/lessons.length:0)+"%"}}/></div></div>}
 {erp&&attendance.days.size>0&&<div className="rounded-2xl bg-sky-50 p-4"><strong>Attendance this month · {attendance.percentage===null?"—":attendance.percentage+"%"}</strong><p>{attendance.present} present · {attendance.late} late · {attendance.absent} absent · {attendance.holiday} holidays</p></div>}
 {visible.length>0&&<select aria-label="Filter school updates" className="w-full rounded-xl border p-3" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All updates</option>{[...new Set(visible.map(r=>r.category))].map(c=><option key={c}>{c}</option>)}</select>}
 <div className="space-y-2">{visible.filter(r=>!filter||r.category===filter).map(r=><article key={r.id} className="rounded-xl bg-slate-50 px-4 py-3"><small>{r.category} · {r.date}</small>{r.category!=="Attendance"&&<h4 className="break-words font-bold">{r.title}</h4>}<p className="whitespace-pre-line break-words">{r.details}</p></article>)}{!visible.length&&<p>No published updates yet.</p>}</div>
 {parent&&<div><h3 className="font-bold">Subjects and lessons</h3>{!progress&&<p>Waiting for the student's learning data.</p>}{progress?.subjects.map(s=><details key={s.id} className="rounded-2xl border border-slate-100 p-4 mt-2"><summary className="cursor-pointer font-bold text-teal-800">{s.name} · {s.totalProgress}%</summary><p>{s.description}</p>{s.courses.map(c=><div key={c.id} className="py-2 pl-4"><strong>{c.title} · {c.progress}%</strong><ul>{c.lessons.map(l=><li key={l.id}>{l.completed?"✓":"○"} {l.title} · {l.duration}</li>)}</ul></div>)}</details>)}{progress?.reflection&&<p>Latest reflection · {progress.reflection}</p>}</div>}
 </>}
 </div></section>
}
