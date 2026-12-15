import {useStudent} from "../components/useStudent";
import {useState} from "react";
import {ArrowLeft,Printer} from "lucide-react";
import {familyRooms} from "../../auth/family";
import {localDate,monthSummary} from "../data/academic.mjs";
import {usePublishedMarks} from "../components/usePublishedMarks";

export function ReportCardPage({onBack,userName}:{onBack:()=>void,userName?:string|null}){
  const rooms=familyRooms();
  const [selected,setSelected]=useStudent();
  const student=rooms.find(r=>r.room===selected);
  return <main className="min-h-screen bg-slate-50 p-4 pb-28 text-slate-800 print:bg-white">
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between print:hidden">
        <button onClick={onBack} className="flex items-center gap-2 py-3 font-semibold"><ArrowLeft size={20}/>Back</button>
        {rooms.length>1&&<select className="max-w-48 rounded-xl bg-white p-3" aria-label="Choose student" value={selected} onChange={e=>setSelected(e.target.value)}>
          {rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}
        </select>}
      </div>
      {student?<StudentReport key={selected} room={student.room} name={student.name||userName||"Student"}/>:<p>Connect a child in ERP to view a report.</p>}
    </div>
  </main>
}

function StudentReport({room,name}:{room:string,name:string}){
  const {marks,rows,loading,error}=usePublishedMarks(room);
  const [month,setMonth]=useState("");
  const shown=marks.filter(m=>m.date.startsWith(month));
  const reports=rows.filter(r=>r.category==="Report card"&&r.date.startsWith(month));
  const months=[...new Set<string>(rows.filter(r=>["Attendance","Marks","Report card"].includes(r.category)).map(r=>r.date.slice(0,7)))].sort().reverse();
  const earned=shown.reduce((sum,m)=>sum+m.score,0);
  const possible=shown.reduce((sum,m)=>sum+m.max,0);
  const period=month||localDate().slice(0,7);
  const attendance=monthSummary(rows,period);
  return <>
    <header className="rounded-3xl bg-gradient-to-br from-sky-100 to-emerald-100 p-6">
      <p className="text-sm font-bold text-teal-800">KINZO · Academic report</p>
      <h1 className="mt-2 break-words text-3xl font-extrabold">{name}</h1>
      <p className="mt-2">{month||"All assessments"}</p>
    </header>
    {error&&<p role="alert">{error}</p>}
    {loading?<p>Loading report…</p>:<>
      <div className="flex flex-wrap justify-between gap-2 print:hidden">
        <select className="rounded-xl border bg-white p-3" aria-label="Report month" value={month} onChange={e=>setMonth(e.target.value)}>
          <option value="">All assessments</option>{months.map(m=><option key={m}>{m}</option>)}
        </select>
        <button disabled={!months.length||!!error} className="flex gap-2 rounded-xl bg-teal-800 p-3 font-semibold text-white disabled:opacity-50" onClick={()=>window.print()}><Printer size={19}/>Print / Save PDF</button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white p-4 shadow-sm"><p>Overall score</p><strong className="text-2xl text-sky-800">{possible?Math.round(earned*100/possible)+"%":"—"}</strong><p className="text-sm text-slate-600">{Number(earned.toFixed(2))} of {Number(possible.toFixed(2))} points</p></div>
        <div className="rounded-2xl bg-white p-4 shadow-sm"><p>Attendance</p><strong className="text-2xl text-teal-800">{attendance.percentage===null?"—":attendance.percentage+"%"}</strong><p className="text-sm text-slate-600">{period}</p></div>
      </div>
      {!shown.length&&<p>No assessment results for this period.</p>}
      {shown.map(m=><article key={m.id} className="break-inside-avoid rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex justify-between gap-3"><h2 className="break-words font-bold">{m.subject}</h2><strong className="whitespace-nowrap">{m.score} / {m.max}</strong></div>
        <p className="mt-1 text-sm capitalize text-slate-600">{m.assessment.replaceAll("-"," ")} · {m.date}</p>
      </article>)}
      {reports.map(r=><article key={r.id} className="break-inside-avoid rounded-2xl bg-white p-4"><h2 className="font-bold">{r.title} · {r.date}</h2><p className="whitespace-pre-line break-words">{r.details}</p></article>)}
    </>}
  </>;
}
