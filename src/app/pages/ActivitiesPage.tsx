import {ArrowLeft,Trophy,Bell} from "lucide-react";
import {usePublishedMarks} from "../components/usePublishedMarks";
export function ActivitiesPage({onBack}:{onBack:()=>void}){
  const {rows,error,loading}=usePublishedMarks();
  const list=rows.filter(r=>["Activity","Notice"].includes(r.category));
  return <main className="min-h-screen bg-gradient-to-br from-sky-50 to-emerald-50 p-5 pb-32">
    <div className="mx-auto max-w-lg space-y-4">
      <button onClick={onBack} className="flex gap-2 rounded-full bg-white p-3 font-bold"><ArrowLeft/>Back to ERP</button>
      <h1 className="text-2xl font-extrabold">Activities and notices</h1>
      {error&&<p role="alert">{error}</p>}
      {!list.length&&<p>{loading?"Loading…":"No activities or notices yet."}</p>}
      {list.map(r=><article key={r.id} className="space-y-2 rounded-3xl bg-white p-5 shadow-sm">
        <div className="flex gap-3 font-semibold text-teal-700">{r.category==="Notice"?<Bell/>:<Trophy/>}{r.date}</div>
        <h2 className="text-lg font-bold">{r.title}</h2><p className="whitespace-pre-wrap break-words">{r.details}</p>
      </article>)}
    </div>
  </main>
}
