import {useStudent} from "../components/useStudent";
import {ArrowLeft,CalendarDays} from "lucide-react";
import {useState} from "react";
import {familyRooms} from "../../auth/family";
import {usePublishedMarks} from "../components/usePublishedMarks";

export function GrowthTimelinePage({onBack}:{onBack:()=>void}){
 const rooms=familyRooms();
 const [selected,select]=useStudent();
 return <main className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-emerald-50 p-5 pb-28">
   <div className="mx-auto max-w-lg space-y-5 text-slate-800">
     <button className="flex gap-2 rounded-full bg-white p-3 font-bold shadow-sm" onClick={onBack}><ArrowLeft/>Back</button>
     <h1 className="text-3xl font-extrabold">Growth Timeline</h1>
     {selected?<><select aria-label="Student" className="w-full rounded-2xl bg-white p-4 font-bold shadow-sm" value={selected} onChange={e=>select(e.target.value)}>
       {rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}
     </select><History key={selected} room={selected}/></>:<p>Connect a student in ERP to see school milestones.</p>}
   </div>
 </main>
}

function History({room}:{room:string}){
 const {rows,loading,error}=usePublishedMarks(room);
 const events=rows.filter(r=>["Marks","Study plan","Activity","Report card","Assignment"].includes(r.category))
   .sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
 if(loading||error)return <p role="status">{error||"Loading milestones..."}</p>;
 if(!events.length)return <p>Marks, assignments and activities will appear here when your school publishes them.</p>;
 return <ol className="ml-3 space-y-4 border-l-2 border-teal-200 pl-5">{events.map(e=>
   <li key={e.id} className="relative break-words rounded-3xl bg-white p-5 shadow-sm">
     <span className="absolute -left-7 top-6 size-3 rounded-full bg-teal-600"/>
     <p className="flex gap-2 text-sm font-bold text-teal-800"><CalendarDays size={18}/>{e.date} · {e.category}</p>
     <h2 className="mt-2 text-lg font-bold">{e.title}</h2><p className="whitespace-pre-line text-slate-600">{e.details}</p>
   </li>)}</ol>;
}
