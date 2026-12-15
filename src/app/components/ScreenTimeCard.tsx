import {Timer} from "lucide-react";
export function ScreenTimeCard({onClick}:{onClick?:()=>void}){
 return <button onClick={onClick} className="rounded-[28px] bg-white p-5 text-left shadow-sm">
   <span className="mb-3 grid size-11 place-items-center rounded-2xl bg-amber-100 text-amber-800"><Timer/></span>
   <span className="block font-extrabold">Focus time</span>
   <span className="text-sm text-slate-600">Set a study timer</span>
 </button>
}
