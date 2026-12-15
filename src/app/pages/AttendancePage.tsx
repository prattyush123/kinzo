import {useState} from "react";
import {ArrowLeft,ChevronLeft,ChevronRight} from "lucide-react";
import {localDate,monthSummary} from "../data/academic.mjs";
import {usePublishedMarks} from "../components/usePublishedMarks";

export function AttendancePage({onBack}:{onBack:()=>void,studentId?:string,studentName?:string}){
 const {rows,loading,error}=usePublishedMarks();
 const [date,setDate]=useState(()=>new Date());
 const month=localDate(date).slice(0,7);
 const stats=monthSummary(rows,month);
 const offset=(new Date(date.getFullYear(),date.getMonth(),1).getDay()+6)%7;
 const shift=(n:number)=>setDate(new Date(date.getFullYear(),date.getMonth()+n,1));
 return <main className="min-h-screen bg-slate-50 pb-24 text-slate-800"><div className="mx-auto max-w-lg">
  <header className="rounded-b-[32px] bg-gradient-to-br from-sky-100 to-emerald-100 p-6">
   <button onClick={onBack} className="flex gap-2 items-center rounded-full bg-white px-4 py-3 font-semibold"><ArrowLeft size={18}/>Back to ERP</button>
   <h1 className="mt-5 text-3xl font-extrabold">Attendance</h1>
   <div className="mt-4 flex items-center justify-between font-bold">
    <button aria-label="Previous month" className="rounded-full bg-white p-3" onClick={()=>shift(-1)}><ChevronLeft/></button>
    {date.toLocaleDateString("en-GB",{month:"long",year:"numeric"})}
    <button aria-label="Next month" disabled={month>=localDate().slice(0,7)} className="rounded-full bg-white p-3 disabled:opacity-40" onClick={()=>shift(1)}><ChevronRight/></button>
   </div>
  </header>
  <section className="p-5 space-y-4">
   {error&&<p role="alert">{error}</p>}
   {loading?<p>Loading attendance…</p>:!stats.days.size?<p>No attendance recorded this month.</p>:<>
    <div className="rounded-3xl bg-white p-5 shadow-sm">
     <strong className="text-3xl text-teal-800">{stats.percentage===null?"—":stats.percentage+"%"}</strong>
     <p className="mt-2">{stats.present} present · {stats.late} late · {stats.absent} absent · {stats.holiday} holidays</p>
     <p className="text-sm text-slate-600 mt-2">Late arrivals count as attended. Holidays are excluded.</p>
    </div>
    <div className="grid grid-cols-7 gap-1 rounded-2xl bg-white p-3 text-center shadow-sm">
     {["M","T","W","T","F","S","S"].map((day,i)=><span className="text-sm font-bold text-slate-500" key={i}>{day}</span>)}
     {Array.from({length:new Date(date.getFullYear(),date.getMonth()+1,0).getDate()},(_,i)=>{
       const status=stats.days.get(i+1)?.status;
       const colors:Record<string,string>={present:"bg-emerald-100 text-emerald-900",absent:"bg-rose-100 text-rose-900",late:"bg-amber-100 text-amber-900",holiday:"bg-sky-100 text-sky-900"};
       return <span key={i} style={i===0?{gridColumnStart:offset+1}:undefined} className={"rounded-xl p-2 text-sm "+(colors[status]||"text-slate-500")}>{i+1}<span className="sr-only">{status||"unmarked"}</span></span>
     })}
    </div>
    {Array.from(stats.days.values()).sort((a:any,b:any)=>b.date.localeCompare(a.date)).map((r:any)=><article key={r.id} className="rounded-2xl bg-white p-4 shadow-sm">
     <div className="flex justify-between items-center"><time dateTime={r.date}>{new Date(r.date+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"long"})}</time>
     <strong className={"capitalize rounded-full px-3 py-1 "+({present:"bg-emerald-50 text-emerald-800",absent:"bg-rose-50 text-rose-800",late:"bg-amber-50 text-amber-900",holiday:"bg-sky-50 text-sky-800"}[r.status])}>{r.status}</strong></div>
     {r.notes&&<p className="mt-2 break-words text-slate-600">{r.notes}</p>}
    </article>)}
   </>}
  </section>
 </div></main>
}
