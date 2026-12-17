import {BookOpen} from "lucide-react";
import {accountStore} from "../../auth/account";

export type Goal={name:string,completed:boolean};
export function readGoals():Goal[]{return JSON.parse(accountStore.getItem("skill-goals")||"[]")}

export function DreamToSkillCard({onClick}:{onClick?:()=>void}){
 const goals=readGoals();
 const done=goals.filter(g=>g.completed).length;
 return <button onClick={onClick} className="min-w-0 rounded-[28px] bg-white p-5 text-left shadow-sm transition hover:shadow-md">
   <BookOpen className="mb-4 size-11 rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-600 p-2.5 text-white"/>
   <strong className="text-slate-800">Dream to Skill</strong>
   <p className="mt-2 break-words text-sm text-slate-600">{goals.find(g=>!g.completed)?.name||(done?"All goals complete":"Set a learning goal")}</p>
   {goals.length>0&&<p className="mt-3 text-sm font-bold text-teal-800">{done} of {goals.length} goals</p>}
 </button>
}
