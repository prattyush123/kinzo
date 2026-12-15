import {useState} from "react";
import {ArrowLeft,Target,Trophy} from "lucide-react";
import {write} from "../../auth/account";
import {useLearning} from "../contexts/LearningContext";
import {readGoals,type Goal} from "../components/DreamToSkillCard";

export function DreamToSkillPage({onBack}:{onBack:()=>void}){
 const {subjects}=useLearning();
 const [goals,set]=useState(readGoals);
 const [text,input]=useState(""),[busy,lock]=useState(false),[status,notify]=useState("");
 const done=goals.filter(g=>g.completed).length;
 const trophies=subjects.filter(s=>s.totalProgress===100);
 async function save(next:Goal[],adding=false){
   lock(true);notify("");
   try{await write("skill-goals",JSON.stringify(next));set(next);if(adding)input("");notify("Goals saved")}
   catch{notify("Could not save. Please try again.")}
   finally{lock(false)}
 }
 return <main className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-emerald-50 p-5 pb-28">
  <div className="mx-auto max-w-lg space-y-5 text-slate-800">
    <button className="flex gap-2 rounded-full bg-white p-3 font-bold shadow-sm" onClick={onBack}><ArrowLeft/>Back</button>
    <h1 className="text-3xl font-extrabold">Dream to Skill</h1>
    <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm">
      <h2 className="flex gap-2 text-lg font-bold"><Target className="text-sky-600"/>{done} of {goals.length} goals complete</h2>
      <form className="flex gap-2" onSubmit={e=>{
        e.preventDefault();
        if(!text.trim()||busy)return;
        if(goals.some(g=>g.name.toLowerCase()===text.trim().toLowerCase()))return notify("That goal is already on your list.");
        save([...goals,{name:text.trim(),completed:false}],true);
      }}>
        <input aria-label="Learning goal" maxLength={90} required disabled={busy} placeholder="What will you practise?" className="min-w-0 flex-1 rounded-2xl border p-3" value={text} onChange={e=>input(e.target.value)}/>
        <button disabled={busy||!text.trim()} className="rounded-2xl bg-teal-800 px-4 font-bold text-white disabled:opacity-60">Add goal</button>
      </form>
      <p role="status" className="text-sm font-medium">{busy?"Saving...":status}</p>
      {goals.map((g,i)=><label key={g.name} className="flex min-h-12 items-center gap-3 rounded-2xl bg-sky-50 p-3">
        <input className="size-5 shrink-0 accent-teal-700" type="checkbox" disabled={busy} checked={g.completed} onChange={()=>save(goals.map((x,j)=>j===i?{...x,completed:!x.completed}:x))}/>
        <span className={"min-w-0 break-words "+(g.completed?"line-through":"")}>{g.name}</span>
      </label>)}
    </section>
    <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm">
      <h2 className="flex gap-2 text-lg font-bold"><Trophy className="text-amber-600"/>Subject trophies · {trophies.length}</h2>
      <p className="text-sm text-slate-600">Complete every lesson in a subject to earn its trophy. Personal goals are tracked separately.</p>
      {subjects.map(s=><div key={s.id}><div className="flex justify-between font-semibold"><span>{s.name}</span><span>{s.totalProgress}%</span></div>
        <progress className="w-full accent-teal-600" aria-label={s.name} max={100} value={s.totalProgress}/></div>)}
    </section>
  </div>
 </main>
}
