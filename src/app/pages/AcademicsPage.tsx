import {useState} from "react";
import {ArrowLeft,BookOpen,GraduationCap,ChevronDown} from "lucide-react";
import {usePublishedMarks} from "../components/usePublishedMarks";
import {currentProfile} from "../../auth/account";
export function AcademicsPage({onBack}:{onBack:()=>void}){
 const {marks,loading,error}=usePublishedMarks();
 const [subject,setSubject]=useState("");
 const subjects=[...new Set(marks.map(m=>m.subject))];
 const visible=marks.filter(m=>!subject||subject===m.subject);
 return <main className="min-h-screen bg-[#F8FAFC] pb-24"><div className="max-w-lg mx-auto">
 <header className="rounded-b-[36px] bg-gradient-to-br from-[#CBE8F8] to-[#CBEBDC] p-6 shadow-sm">
 <button onClick={onBack} aria-label="Back to ERP" className="rounded-full bg-white p-3 text-slate-700 shadow-sm"><ArrowLeft size={20}/></button>
 <div className="flex items-center gap-3 mt-6"><span className="bg-white p-3 rounded-2xl text-[#397A65]"><GraduationCap/></span><div><h1 className="font-extrabold text-3xl text-slate-800">Academics</h1><p className="text-slate-700">{currentProfile()?.name}</p></div></div></header>
 <section className="p-5 space-y-4"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-bold text-lg text-slate-800">Assessment results</h2><label className="relative"><select aria-label="Filter by subject" className="appearance-none max-w-40 rounded-xl border bg-white py-2 pl-3 pr-8 text-sm" value={subject} onChange={e=>setSubject(e.target.value)}><option value="">All subjects</option>{subjects.map(s=><option key={s}>{s}</option>)}</select><ChevronDown size={14} className="absolute right-2 top-3 pointer-events-none"/></label></div>
 {error&&<p role="alert">{error}</p>}{!visible.length&&<p className="rounded-2xl bg-white p-5">{loading?"Loading marks…":"Your teacher's published marks will appear here."}</p>}
 {visible.map(m=><article key={m.id} className="rounded-[26px] border border-slate-100 bg-white p-5 shadow-sm"><div className="flex justify-between items-center gap-3"><div className="flex items-center gap-3"><span className="rounded-xl bg-emerald-50 text-teal-700 p-2"><BookOpen size={20}/></span><h3 className="font-bold text-slate-800">{m.subject}</h3></div><strong className="text-slate-800">{m.score} / {m.max}</strong></div><div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-[#4CA1D9] to-[#88BCA1]" style={{width:Math.min(100,100*m.score/m.max)+"%"}}/></div><p className="mt-3 text-sm capitalize text-slate-600">{m.assessment.replaceAll("-"," ")} · {m.date}</p></article>)}</section></div></main>
}
