import {useEffect,useState} from "react";
import {api} from "../../auth/account";
import {keyFor} from "../../auth/family";
import {open} from "../../auth/crypto.mjs";
import {currentRecords,markOf} from "../data/academic.mjs";
import {linkedStudents} from "./SchoolRecords";

export function MarkHistory(){
  const rooms=linkedStudents();
  const [selected,select]=useState("");
  const [expanded,expand]=useState(false);
  const [revision,reload]=useState(0);
  const [items,setItems]=useState<any[]>([]);
  const [status,setStatus]=useState("");
  const room=rooms.find(r=>r.room===selected)||rooms[0];
  useEffect(()=>{
    if(!expanded||!room)return;
    let live=true;
    async function load(){
      setStatus("Loading history...");
      try{
        const key=await keyFor(room);
        const rows=await api("school/history",{room:room.room});
        const entries=await Promise.all(rows.map(async (row:any)=>({
          ...JSON.parse(await open(key,room.room,"entry",row.data)),
          id:row.id,author:row.author,published:row.published
        })));
        const results=entries.filter(e=>!e.sample&&e.category==="Marks"&&markOf(e));
        const current=new Set(currentRecords(results).map(e=>e.id));
        if(!live)return;
        setItems(results.map(e=>({...markOf(e),author:e.author,published:e.published,current:current.has(e.id)})));
        setStatus(results.length?"":"No published marks for this student.");
      }catch{if(live)setStatus("History unavailable. Select Refresh to retry.")}
    }
    const refresh=()=>reload(n=>n+1);
    load();
    window.addEventListener("kinzo-school-published",refresh);
    return()=>{live=false;window.removeEventListener("kinzo-school-published",refresh)};
  },[expanded,room?.room,revision]);
  if(!room)return null;
  return <details className="mb-5 rounded-2xl border border-sky-100 bg-sky-50 p-4 text-slate-800"
    onToggle={e=>expand(e.currentTarget.open)}>
    <summary className="cursor-pointer font-bold text-sky-900">Mark history</summary>
    <div className="my-3 flex gap-3">
      <select className="min-w-0 flex-1 rounded-xl bg-white p-3" aria-label="Student history" value={room.room}
        onChange={e=>{setItems([]);select(e.target.value)}}>
        {rooms.map(r=><option key={r.room} value={r.room}>{r.name}{r.demoId?" · Demo":""}</option>)}
      </select>
      <button className="rounded-xl bg-white px-4 font-semibold text-teal-800" onClick={()=>reload(n=>n+1)}>Refresh</button>
    </div>
    {status?<p role="status">{status}</p>:<ol className="max-h-80 space-y-2 overflow-auto">
      {items.map(item=><li key={item.id} className="rounded-2xl bg-white p-4">
        <div className="flex flex-wrap justify-between gap-2 font-bold">
          <span className="break-all">{item.subject} · {item.score} / {item.max}</span>
          <span className={item.current?"text-teal-800":"text-slate-600"}>{item.current?"Current":"Superseded"}</span>
        </div>
        <p className="text-sm">{item.assessment} · {item.date}</p>
        <p className="mt-2 break-words text-sm text-slate-600">{item.published?
          (item.author||"Former administrator")+" · "+new Date(item.published).toLocaleString():"Earlier record · author and save time unavailable"}</p>
      </li>)}
    </ol>}
  </details>;
}
