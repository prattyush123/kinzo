import {usePublishedMarks} from "../components/usePublishedMarks";
export function AIStudyPlannerPage({onBack,onViewWeeklyPlan}:{onBack:()=>void,onViewWeeklyPlan:()=>void}){
 const {rows,loading,error}=usePublishedMarks();
 const plans=rows.filter(r=>r.category==="Study plan"||r.category==="Assignment");
 return <main className="min-h-screen bg-gradient-to-br from-sky-50 to-emerald-50 p-5 pb-44"><div className="mx-auto max-w-lg space-y-4">
   <button className="rounded-full bg-white p-3 font-bold" onClick={onBack}>Back</button>
   <h1 className="text-3xl font-extrabold">Study planner</h1>
   <button className="w-full rounded-2xl bg-teal-800 p-4 font-bold text-white" onClick={onViewWeeklyPlan}>Open weekly timetable</button>
   {error&&<p role="alert">{error}</p>}
   {!plans.length&&<p>{loading?"Loading…":"Your teacher’s assignments and study plans will appear here."}</p>}
   {plans.map(p=><article key={p.id} className="rounded-3xl bg-white p-5 shadow-sm"><small>{p.category} · {p.date}</small><h2 className="my-2 font-bold">{p.title}</h2><p className="whitespace-pre-line break-words">{p.details}</p></article>)}
 </div></main>
}
