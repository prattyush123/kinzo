import {useStudent} from "../components/useStudent";
import {useLayoutEffect,useEffect,useState,useRef} from "react";
import {familyRooms,joinFamily,readLearning,readSchoolUpdates} from "../../auth/family";
import type {Subject} from "../data/courseData";
import {currentRecords,localDate,monthSummary} from "../data/academic.mjs";
import {
  ArrowLeft, Bell, BookOpen, Calculator, CalendarDays, CheckCircle2, ChevronDown,
  Circle, FlaskConical, Globe2, Landmark, Link2, Monitor, Palette, PenLine, UserPlus
} from "lucide-react";

const card="rounded-[28px] border border-white bg-white/90 shadow-[0_8px_30px_rgba(32,51,76,0.06)]";
const subjects = [
  [Calculator,"bg-sky-100 text-sky-700"], [FlaskConical,"bg-emerald-100 text-emerald-700"],
  [Globe2,"bg-violet-100 text-violet-700"], [Landmark,"bg-amber-100 text-amber-700"],
  [Monitor,"bg-indigo-100 text-indigo-700"], [PenLine,"bg-rose-100 text-rose-700"],
  [Palette,"bg-orange-100 text-orange-700"]
] as const;

function SubjectRow({subject:s,index}:{subject:Subject,index:number}){
  const [Icon,color]=subjects[index%subjects.length];
  return <details className="group border-b border-slate-100 last:border-0">
    <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 rounded-xl py-3 hover:bg-slate-50 focus-visible:outline-sky-600 [&::-webkit-details-marker]:hidden">
      <span className={"grid size-10 shrink-0 place-items-center rounded-2xl "+color}><Icon size={21}/></span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 text-sm font-extrabold">
          <span className="break-words">{s.name}</span><span className="text-xs text-slate-600">{s.totalProgress}%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-[#4CA1D9] to-[#78BD9D] transition-all" style={{width:s.totalProgress+"%"}}/></div>
      </div>
      <ChevronDown size={17} className="shrink-0 text-slate-500 transition-transform group-open:rotate-180"/>
    </summary>
    <div className="mb-4 space-y-4 rounded-2xl bg-slate-50 p-4 text-sm">
      <p className="text-slate-600">{s.description}</p>
      {s.courses.map(c=><div key={c.id}>
        <strong>{c.title} · {c.progress}%</strong>
        <ul className="mt-2 space-y-2">{c.lessons.map(l=><li key={l.id} className="flex items-center gap-2">
          {l.completed?<CheckCircle2 aria-label="Completed" size={16} className="shrink-0 text-emerald-600"/>:<Circle aria-label="Incomplete" size={15} className="shrink-0 text-slate-400"/>}
          <span className="flex-1 break-words">{l.title}</span><small className="text-slate-500">{l.duration}</small>
        </li>)}</ul>
      </div>)}
    </div>
  </details>
}

export function FamilyLearning({parent=false,erp=false,onBack}:{parent?:boolean,erp?:boolean,onBack?:()=>void}){
 const connector=useRef<HTMLDetailsElement>(null);
 const [expanded,expand]=useState(false);
 const [loaded,setLoaded]=useState(false);
 const [rooms,setRooms]=useState(familyRooms),[selected,select]=useStudent(),[code,input]=useState(""),[busy,lock]=useState(false),[error,setError]=useState("");
 const [syncError,setSyncError]=useState("");
 const [records,setRecords]=useState<any[]>([]),[progress,setProgress]=useState<{subjects:Subject[],reflection?:string}|null>(null);
 const room=rooms.find(r=>r.room===selected)||rooms[0];
 useEffect(()=>{const sync=()=>setRooms(familyRooms());window.addEventListener("kinzo-roster",sync);return()=>window.removeEventListener("kinzo-roster",sync)},[]);
 useLayoutEffect(()=>{
   let live=true,pending=false,after=0,version=0;setLoaded(false);expand(false);setSyncError("");setRecords([]);setProgress(null);setError("");
   if(!room)return;
   async function update(){
    if(pending)return;pending=true;
    try{
     const [rows,snapshot]=await Promise.all([readSchoolUpdates(room!,after),parent?readLearning(room!,version):null]);
     if(!live)return;
     setLoaded(true);setSyncError("");if(rows.length){after=rows[0].id;setRecords(prev=>currentRecords([...rows,...prev]))}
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
 const visible=records.filter(x=>x.category!=="Enrolment").filter(x=>erp||["Marks","Subject details","Assignment","Study plan","Report card"].includes(x.category));
 const percent=lessons.length?Math.round(done*100/lessons.length):0;
 const filtered=visible.filter(r=>!filter||r.category===filter);
 const initials=room?.name.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join("").toUpperCase();
 return <section className="mx-auto max-w-2xl space-y-5 px-4 text-slate-800">
  {parent&&<>
   <header className="flex items-center gap-3">
    {onBack&&<button aria-label="Back" onClick={onBack} className="grid size-11 place-items-center rounded-full bg-white shadow-sm"><ArrowLeft size={21}/></button>}
    <h1 className="text-2xl font-extrabold tracking-tight">{erp?"Academic ERP":"Learning progress"}</h1>
   </header>
   <div className={card+" bg-gradient-to-br from-white via-sky-50 to-emerald-50 p-5"}>
    {room&&<div className="flex items-center gap-3">
      <div className="grid size-14 shrink-0 place-items-center rounded-[20px] border-[3px] border-white bg-gradient-to-br from-sky-100 to-emerald-100 text-xl font-black text-teal-800 shadow-md">{initials}</div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">Linked student</p>
        {rooms.length>1?<select aria-label="Choose student" value={room.room} className="w-full bg-transparent py-1 text-lg font-bold" onChange={e=>{setFilter("");select(e.target.value)}}>{rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}</select>:<h2 className="break-words text-xl font-extrabold">{room.name}</h2>}
        <p className="text-sm font-semibold text-slate-600">{records.find(r=>r.category==="Enrolment")?.details}</p>
      </div>
    </div>}
    {room&&progress&&<div className="mt-5 flex items-center justify-between rounded-[22px] bg-white/85 px-5 py-4">
      <div><p className="flex items-center gap-2 text-sm font-bold text-slate-600"><BookOpen size={17} className="text-sky-600"/>Lessons completed</p>
       <strong className="mt-1 block text-2xl font-black">{done} of {lessons.length}</strong>
      </div>
      <div style={{background:"conic-gradient(#56B79B "+percent+"%,#E4EFF5 0)"}} className="grid size-16 shrink-0 place-items-center rounded-full"><div className="grid size-[52px] place-items-center rounded-full bg-white text-sm font-extrabold text-teal-800">{percent}%</div></div>
    </div>}
    <details ref={connector} open={!rooms.length||undefined} className="group">
      <summary className={"flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-sky-800 [&::-webkit-details-marker]:hidden "+(room?"mt-4":"")}><UserPlus size={18}/>Connect a child<ChevronDown size={16} className="ml-auto transition-transform group-open:rotate-180"/></summary>
      <form className="mt-3 space-y-3" onSubmit={async e=>{
        e.preventDefault();lock(true);setError("");
        try{
          await joinFamily(code.trim());const next=familyRooms();setRooms(next);setFilter("");select(next[next.length-1].room);input("");
          if(connector.current)connector.current.open=false;
        }catch(e){setError(e instanceof Error?e.message:"Connection failed")}finally{lock(false)}
      }}>
        <p className="text-sm text-slate-600">Enter the student code shown on your child’s Home or Profile page.</p>
        <input aria-label="Student connection code" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3" placeholder="Student connection code" value={code} required onChange={e=>input(e.target.value)}/>
        <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-300 to-emerald-200 py-3 font-extrabold text-slate-900"><Link2 size={18}/>{busy?"Connecting…":"Connect child"}</button>
        {error&&<p className="text-sm text-rose-700" role="alert">{error}</p>}
      </form>
    </details>
   </div>
  </>}
  {syncError&&<p role="status" className="rounded-2xl bg-amber-50 p-4 text-amber-900">{syncError}</p>}
  {room&&<>
   {erp&&attendance.days.size>0&&<div className={card+" p-5"}>
     <div className="flex items-center gap-3"><span className="rounded-2xl bg-sky-100 p-3 text-sky-700"><CalendarDays size={20}/></span><h2 className="flex-1 font-extrabold">Attendance this month</h2><strong className="text-xl text-sky-700">{attendance.percentage===null?"—":attendance.percentage+"%"}</strong></div>
     <p className="mt-3 text-sm font-semibold text-slate-600">{attendance.present} present · {attendance.late} late · {attendance.absent} absent · {attendance.holiday} holidays</p>
   </div>}
   <div className={card+" p-5"}>
     <div className="flex flex-wrap items-center gap-3">
       <span className="rounded-2xl bg-amber-100 p-2.5 text-amber-700"><Bell size={19}/></span>
       <h2 className="flex-1 text-lg font-extrabold tracking-tight">{erp?"School updates":"School learning updates"}</h2>
       {visible.length>0&&<select aria-label="Filter school updates" className="max-w-full rounded-xl bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700" value={filter} onChange={e=>{expand(false);setFilter(e.target.value)}}><option value="">All updates</option>{[...new Set(visible.map(r=>r.category))].map(c=><option key={c}>{c}</option>)}</select>}
     </div>
     {!visible.length&&<p className="mt-3 text-sm text-slate-600">{loaded?"No school updates yet. New records will appear here.":"Loading school records…"}</p>}
     {filtered.slice(0,expanded?undefined:3).map(r=><article key={r.id} className="mt-3 rounded-2xl bg-slate-50 p-4">
       <div className="flex justify-between text-xs font-bold text-teal-700"><span>{r.category}</span><time className="text-slate-500">{r.date}</time></div>
       {r.category!=="Attendance"&&<h3 className="mt-1 break-words font-extrabold">{r.title}</h3>}
       <p className="whitespace-pre-line break-words text-sm text-slate-600">{r.details}</p>
     </article>)}
     {filtered.length>3&&<button className="mt-3 w-full py-2 font-bold text-sky-800" onClick={()=>expand(!expanded)}>{expanded?"Show fewer updates":"View all "+filtered.length+" updates"}</button>}
   </div>
   {parent&&<div key={room.room} className={card+" px-5 py-4"}>
    <h2 className="mb-2 flex items-center gap-3 text-lg font-extrabold tracking-tight"><span className="rounded-2xl bg-gradient-to-br from-[#88BCA1] to-[#43896F] p-2.5 text-white shadow-sm"><BookOpen size={20}/></span>Subjects and lessons</h2>
    {!progress&&<p className="py-3 text-sm text-slate-600">Waiting for learning progress.</p>}
    {progress?.subjects.map((s,index)=><SubjectRow key={s.id} subject={s} index={index}/>)}
    {progress?.reflection&&<p className="rounded-2xl bg-emerald-50 p-4 text-sm">Latest reflection · {progress.reflection}</p>}
   </div>}
  </>}
 </section>
}
