import {useEffect,useState} from "react";
import {ArrowLeft,RefreshCw} from "lucide-react";
import {linkedStudents} from "../components/SchoolRecords";
import {readSchoolUpdates} from "../../auth/family";
import {currentRecords,publishedMarks,localDate,monthSummary} from "../data/academic.mjs";

export function AnalyticsDashboard({onBack}:{onBack:()=>void}){
 const [demo,toggle]=useState(false);
 const [revision,refresh]=useState(0);
 const [records,update]=useState<any[]|null>(null);
 const [error,fail]=useState(false);
 const roster=linkedStudents().filter(r=>Boolean(r.demoId)===demo);
 useEffect(()=>{
   let live=true;
   update(null);fail(false);
   async function load(){
     const all=[];
     for(let i=0;i<roster.length&&live;i+=5){
       const batch=await Promise.all(roster.slice(i,i+5).map(async r=>currentRecords(await readSchoolUpdates(r,0))));
       all.push(...batch);
     }
     if(live)update(all);
   }
   load().catch(()=>{if(live)fail(true)});
   return()=>{live=false};
 },[demo,revision]);
 const marks=records?.flatMap(publishedMarks)||[];
 const bySubject=new Map<string,number[]>();
 for(const m of marks){
   if(!bySubject.has(m.subject))bySubject.set(m.subject,[]);
   bySubject.get(m.subject)!.push(m.score*100/m.max);
 }
 const month=localDate().slice(0,7);
 const attendance=records?.map(list=>monthSummary(list,month))||[];
 const present=attendance.reduce((total,a)=>total+a.present+a.late,0);
 const total=present+attendance.reduce((total,a)=>total+a.absent,0);
 return <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-5 text-slate-800">
   <div className="mx-auto max-w-3xl space-y-6">
    <div className="flex items-center justify-between">
      <button aria-label="Back to admin" className="flex gap-2 rounded-2xl bg-white p-3 font-bold shadow-sm" onClick={onBack}><ArrowLeft/>Back</button>
      <button className="flex gap-2 rounded-2xl bg-teal-800 p-3 font-bold text-white" onClick={()=>refresh(n=>n+1)}><RefreshCw size={20}/> Refresh</button>
    </div>
    <h1 className="text-3xl font-extrabold">Platform Analytics</h1>
    <div className="flex gap-2">{["School records","Practice roster"].map((label,i)=>
      <button key={label} aria-pressed={demo===Boolean(i)} className={"rounded-full px-4 py-3 font-semibold "+(demo===Boolean(i)?"bg-teal-800 text-white":"bg-white shadow-sm")} onClick={()=>toggle(Boolean(i))}>{label}</button>)}</div>
    {error?<p role="alert">Could not read school records. Select Refresh to try again.</p>:!records?<p role="status">Calculating results...</p>:<>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{[
      ["Students",records.length],["Published marks",marks.length],["Attendance · "+month,total?Math.round(present*100/total)+"%":"No records"]
    ].map(([title,n])=><div key={title} className="last:col-span-2 sm:last:col-span-1 rounded-3xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-600">{title}</p><strong className="text-2xl text-teal-800">{n}</strong></div>)}</div>
    <section className="space-y-4 rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-extrabold">Average by subject</h2>
      <p className="text-sm text-slate-600">Each published result counts once, as a percentage of its maximum. Corrections replace earlier scores.</p>
      {!marks.length&&<p>No published results for this roster.</p>}
      {[...bySubject].map(([name,scores])=>{
        const mean=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length);
        return <div key={name}><div className="flex justify-between gap-2 font-bold"><span className="min-w-0 break-words">{name} ({scores.length})</span>{mean}%</div>
         <progress className="k-mean w-full" aria-label={name} max={100} value={mean}/></div>
      })}
    </section></>}
   </div>
 </main>
}
