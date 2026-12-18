import {ArrowLeft, CalendarDays} from "lucide-react";
import {usePublishedMarks} from "../components/usePublishedMarks";
export function AIStudyPlannerPage({onBack,onViewWeeklyPlan}:{onBack:()=>void,onViewWeeklyPlan:()=>void}){
 const {rows,loading,error}=usePublishedMarks();
 const plans=rows.filter(r=>r.category==="Study plan"||r.category==="Assignment");
 return <main className="kinzo-page min-h-screen bg-gradient-to-br from-sky-50 to-emerald-50 p-5 pb-44"><div className="mx-auto max-w-lg space-y-4">
   <button className="flex gap-2 rounded-full bg-white p-3 font-bold" onClick={onBack}><ArrowLeft/>Back</button>
   <h1 className="text-3xl font-extrabold">Study planner</h1>
   <button className="kinzo-cta w-full" onClick={onViewWeeklyPlan}><CalendarDays size={20}/>Open weekly timetable</button>
   {error&&<p role="alert">{error}</p>}
   {!error&&!plans.length&&<p className="rounded-3xl bg-white p-5 text-center text-slate-600 shadow-sm">{loading?"Loading…":"No assigned work yet."}</p>}
   {plans.map(p=><article key={p.id} className="rounded-3xl bg-white p-5 shadow-sm"><small>{p.category} · {p.date}</small><h2 className="my-2 font-bold">{p.title}</h2><p className="whitespace-pre-line break-words">{p.details}</p></article>)}
 </div></main>
}
