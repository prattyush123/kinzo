import {Timer} from "lucide-react";
export function ScreenTimeCard({onClick}:{onClick?:()=>void}){
 return <button onClick={onClick} className="rounded-[28px] bg-white p-5 text-left shadow-sm">
   <span className="mb-3 grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-400 text-white"><Timer/></span>
   <span className="block font-extrabold">Focus time</span>
   <span className="text-sm text-slate-600">Pomodoro timer</span>
 </button>
}
