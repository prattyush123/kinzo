import {Heart} from "lucide-react";
export function HealthChartCard({onClick}:{onClick?:()=>void}){
 return <button onClick={onClick} className="rounded-[28px] bg-white p-5 text-left shadow-sm">
   <span className="mb-3 grid size-11 place-items-center rounded-2xl bg-rose-100 text-rose-800"><Heart/></span>
   <span className="block font-extrabold">Wellbeing</span>
   <span className="text-sm text-slate-600">Log a reading</span>
 </button>
}
