import {useState} from "react";
import {practice} from "../data/practice.mjs";

export function Practice({course}:{course:string}){
  const [choice,setChoice]=useState<number>();
  const question=practice[course];
  if(!question)return null;
  const [prompt,a,b,correct,why]=question;
  return <section className="mb-5 rounded-3xl bg-white p-5 text-slate-800 shadow-sm">
    <h3 className="font-bold text-teal-800">Quick check</h3>
    <p className="my-2 font-semibold">{prompt}</p>
    <div className="grid gap-2 sm:grid-cols-2">{[a,b].map((answer,i)=>
      <button key={answer} aria-pressed={choice===i} onClick={()=>setChoice(i)}
        className={"min-h-12 rounded-2xl p-3 text-left font-medium "+(choice===i?"bg-teal-800 text-white":"bg-sky-50 text-sky-900")}>{answer}</button>
    )}</div>
    <p className="mt-3 text-sm text-slate-600" role="status">
      {choice===undefined?"Practice only. Mark each lesson separately to track progress.":(choice===correct?"Correct. ":"Try again. ")+why}
    </p>
  </section>;
}
