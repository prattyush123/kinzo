import {useStudent} from "../components/useStudent";
import {useEffect,useState} from "react";
import {api,currentProfile,accountStore,write} from "../../auth/account";
import {familyRooms,keyFor} from "../../auth/family";
import {seal,open} from "../../auth/crypto.mjs";


const button="rounded-2xl bg-teal-800 px-4 py-3 font-bold text-white disabled:opacity-60";
const field="w-full rounded-xl border border-slate-200 bg-slate-50 p-3";
export const panel="mx-auto max-w-lg space-y-4 rounded-[28px] bg-white p-5 text-slate-800 shadow-sm";
type Kind="health"|"position"|"focus";
export function FamilyInfo({kind}:{kind:Kind}){
 const rooms=familyRooms();
 const [choice,choose]=useStudent();
 const room=rooms.find(r=>r.room===choice)||rooms[0];
 return <section className={panel}>
   <h2 className="text-xl font-extrabold">{{health:"Wellbeing journal",position:"Location sharing",focus:"Focus time"}[kind]}</h2>
   {rooms.length>1?<select aria-label="Choose child" className={field} value={room.room} onChange={e=>choose(e.target.value)}>{rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}</select>:<strong>{room?.name}</strong>}
   {room?<Info key={room.room+kind} room={room} kind={kind}/>:<p>Connect a student in ERP first.</p>}
 </section>
}
function Info({room,kind}:{room:ReturnType<typeof familyRooms>[number],kind:Kind}){
 const child=currentProfile()?.role==="child";
 const [value,set]=useState<any>(null),[version,revision]=useState(-1);
 const [busy,lock]=useState(false),[problem,error]=useState(""),[now,tick]=useState(Date.now);
 const [status,notify]=useState("");
 const [duration,change]=useState("25");
 const [metric,select]=useState("Sleep (hours)");
 const [number,input]=useState("");
 useEffect(()=>{
   let active=true,last=0,timer:number;
   async function refresh(){
     try{
       const row=await api("school/family-info",{room:room.room,kind,version:last});
       const data=row.data?JSON.parse(await open(await keyFor(room),room.room,kind,row.data)):null;
       if(!active)return;
       if(row.data){last=row.version;set(data)}
       revision(last);error("");
     }catch{if(active)error("Could not refresh. Retrying…")}
     finally{if(active&&(!child||last===0&&version<0))timer=window.setTimeout(refresh,3500)}
   }
   if(!child||version<0)refresh();
   const clock=window.setInterval(()=>tick(Date.now()),kind==="focus"?1000:10000);
   return()=>{active=false;clearTimeout(timer);clearInterval(clock)};
 },[child,room.room,kind,version<0]);
 async function save(next:any){
   lock(true);notify("");
   try{
     const data=await seal(await keyFor(room),room.room,kind,JSON.stringify(next));
     const row=await api("school/family-info",{room:room.room,kind,version,data});
     revision(row.version);set(next);error("");notify("Saved");input("");tick(Date.now());
   }catch{error("Save failed. Reload the record and retry.")}
   finally{lock(false)}
 }
 const feedback=<>{problem&&<p role="alert" className="text-rose-800">{problem} <button className="font-bold underline" onClick={()=>revision(-1)}>Reload</button></p>}{status&&<p role="status" className="text-teal-800">{status}</p>}</>;
 if(version<0)return <>{feedback}<p>Loading record…</p></>;
 if(kind==="health")return <>
   {child&&<form className="space-y-3" onSubmit={e=>{e.preventDefault();save([{metric,number:+number,at:Date.now()},...(value||[])].slice(0,100))}}>
     <p className="text-sm">Manual entries are visible to your linked parent. The latest 100 readings are kept.</p>
     <select className={field} aria-label="Reading type" value={metric} onChange={e=>{select(e.target.value);input("")}}>{["Sleep (hours)","Water (glasses)","Activity (minutes)","Heart rate (bpm)"].map(m=><option key={m}>{m}</option>)}</select>
     <input className={field} aria-label="Reading" type="number" required placeholder="Enter reading" min={metric.startsWith("Heart")?1:0} step={metric.startsWith("Sleep")?0.1:1} max={metric.startsWith("Sleep")?24:metric.startsWith("Activity")?1440:metric.startsWith("Water")?100:400} value={number} onChange={e=>input(e.target.value)}/>
     <button className={button} disabled={busy}>Save reading</button>
   </form>}
   {feedback}
   {!value?.length&&<p>No readings recorded yet.</p>}
   {value?.map((r:any,i:number)=><article className="rounded-2xl bg-sky-50 p-4" key={i}><b>{r.metric} · {r.number}</b><p className="text-sm text-slate-600">Manual entry · {new Date(r.at).toLocaleString()}</p></article>)}
 </>;
 if(kind==="position")return <>
   <p className="text-sm">One location at a time, shared with the linked parent. No background tracking.</p>
   {value?.at?<div className="rounded-2xl bg-sky-50 p-4">
     <strong>{now-value.at>300000?"Outdated location":"Last shared location"}</strong>
     <p>{value.lat}, {value.lng} · ±{value.accuracy} m</p>
     <p>{new Date(value.at).toLocaleString()}</p>
     <a className="block py-2 font-semibold text-sky-800 underline" target="_blank" rel="noreferrer" href={"https://www.openstreetmap.org/?mlat="+value.lat+"&mlon="+value.lng}>Open in OpenStreetMap</a>
   </div>:<p>No location shared.</p>}
   {child&&<div className="flex flex-wrap gap-2"><button disabled={busy} className={button} onClick={()=>{
     if(!navigator.geolocation)return error("This device does not support location.");
     lock(true);notify("");
     navigator.geolocation.getCurrentPosition(p=>save({lat:p.coords.latitude.toFixed(5),lng:p.coords.longitude.toFixed(5),accuracy:Math.round(p.coords.accuracy),at:p.timestamp}),()=>{error("Location unavailable. Check permission and try again.");lock(false)},{timeout:12000,maximumAge:0});
   }}>{busy?"Getting location…":"Share current location"}</button>
   {value?.at&&<button disabled={busy} className="p-3 font-bold text-rose-800" onClick={()=>save(null)}>Clear location</button>}</div>}
   {feedback}
 </>;
 const left=Math.max(0,Math.ceil(((value?.end||0)-now)/1000));
 return <>
   <p>Study timer shared with the linked parent. Other apps are not monitored or blocked.</p>
   <p className="text-4xl font-black tabular-nums text-teal-800">{Math.floor(left/60)}:{String(left%60).padStart(2,"0")}</p>
   <p>{left?"Focus session in progress":value?.end?"Session ended":"No active session"}</p>
   {child&&<form className="space-y-3" onSubmit={e=>{e.preventDefault();save(left?null:{end:Date.now()+Number(duration)*60000})}}>
     {!left&&<label>Minutes<input type="number" required min="1" max="180" className={field} value={duration} onChange={e=>change(e.target.value)}/></label>}
     <button className={button} disabled={busy}>{left?"End session":"Start focus session"}</button>
   </form>}{feedback}
 </>
}

export function Contacts(){
 const [list,set]=useState<{name:string,phone:string}[]>(()=>JSON.parse(accountStore.getItem("contacts")||"[]"));
 const [problem,error]=useState("");
 const [saving,lock]=useState(false);
 async function commit(next:typeof list){
   lock(true);
   try{await write("contacts",JSON.stringify(next));set(next);error("");return true}
   catch{error("Save failed. Try again.");return false}
   finally{lock(false)}
 }
 return <section className={panel}>
   <h2 className="text-xl font-bold">Trusted contacts</h2>
   {list.map(c=><div key={c.phone} className="flex items-center justify-between gap-2"><a className="break-all py-3 font-semibold text-sky-800 underline" href={"tel:"+c.phone}>{c.name} · {c.phone}</a><button disabled={saving} onClick={()=>commit(list.filter(x=>x.phone!==c.phone))}>Remove</button></div>)}
   <form className="space-y-3" onSubmit={async e=>{
     e.preventDefault();const form=e.currentTarget,d=new FormData(form),name=String(d.get("contact")).trim(),phone=String(d.get("phone")).replace(/[ ()-]/g,"");
     if(!name||!/^\+?\d{7,15}$/.test(phone)||list.some(c=>c.phone===phone))return error("Enter a name and a unique 7–15 digit phone number.");
     if(await commit([...list,{name,phone}]))form.reset();
   }}>
    <input className={field} required name="contact" placeholder="Contact name" maxLength={60}/>
    <input className={field} type="tel" required name="phone" placeholder="Phone number"/>
    <label className="block text-sm"><input type="checkbox" required/> I checked this number with my trusted contact.</label>
    <button className={button} disabled={saving}>Add contact</button>
    {problem&&<p role="alert">{problem}</p>}
   </form>
 </section>
}
