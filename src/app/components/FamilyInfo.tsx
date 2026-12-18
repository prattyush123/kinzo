import {MapPin, Phone, HeartPulse, Plus, Navigation, Trash2, X} from "lucide-react";
import {SchoolHills} from "./KinzoBrand";
import {Pomodoro} from "./Pomodoro";
import {useStudent} from "../components/useStudent";
import {useEffect,useState} from "react";
import {api,currentProfile,accountStore,write} from "../../auth/account";
import {familyRooms,keyFor} from "../../auth/family";
import {seal,open} from "../../auth/crypto.mjs";


const button="kinzo-cta w-full";
const field="w-full rounded-xl border border-slate-200 bg-slate-50 p-3";
export const panel="mx-auto max-w-lg space-y-4 rounded-[28px] bg-white p-5 text-slate-800 shadow-sm";
type Kind="health"|"position"|"focus";
export function FamilyInfo({kind,fixedRoom}:{kind:Kind,fixedRoom?:string}){
 const rooms=familyRooms();
 const [choice,choose]=useStudent();
 const room=fixedRoom?rooms.find(r=>r.room===fixedRoom):rooms.find(r=>r.room===choice)||rooms[0];
 const child=currentProfile()?.role==="child";
 return <section className={kind==="focus"?"mx-auto w-full max-w-md rounded-[32px] border border-white bg-white p-5 shadow-[0_16px_54px_rgba(39,84,125,0.10)] sm:p-6" : "family-card "+kind}>
   {kind==="health"&&<h2><HeartPulse/>Wellbeing journal</h2>}
   {kind==="position"&&<h2><MapPin/>Location</h2>}
   {!child&&room&&<div className="mb-2 text-slate-600">
     {rooms.length>1&&!fixedRoom?<select aria-label="Choose child" className={field} value={room.room} onChange={e=>choose(e.target.value)}>{rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}</select>:<strong>{room.name}</strong>}
   </div>}
   {room?<Info key={room.room+kind} room={room} kind={kind}/>:<p>Connect a student in ERP first.</p>}
 </section>
}
function Info({room,kind}:{room:ReturnType<typeof familyRooms>[number],kind:Kind}){
 const child=currentProfile()?.role==="child";
 const [value,set]=useState<any>(null),[version,revision]=useState(-1);
 const [busy,lock]=useState(false),[problem,error]=useState(""),[now,tick]=useState(Date.now);
 const [status,notify]=useState("");
 const [refreshKey,reload]=useState(0);

 const [metric,select]=useState("Sleep (hours)");
 const [number,input]=useState("");
 useEffect(()=>{
   let active=true,last=0,timer:number,failures=0;
   async function refresh(){
     try{
       const row=await api("school/family-info",{room:room.room,kind,version:last});
       const data=row.data?JSON.parse(await open(await keyFor(room),room.room,kind,row.data)):null;
       if(!active)return;
       if(row.data){last=row.version;set(data);tick(Date.now())}
       failures=0;revision(last);error("");
     }catch{
       failures++;
       if(active&&failures>1)error("Could not refresh. Retrying…");
     }finally{
       if(active&&(!child||failures))timer=window.setTimeout(refresh,failures===1?400:3500);
     }
   }
   refresh();
   return()=>{active=false;clearTimeout(timer)};
 },[child,room.room,kind,refreshKey]);
 useEffect(()=>{
   if(kind==="health"||kind==="focus"&&!value?.end)return;
   const sync=()=>tick(Date.now());
   const clock=window.setInterval(sync,kind==="focus"?500:10000);
   document.addEventListener("visibilitychange",sync);
   return()=>{clearInterval(clock);document.removeEventListener("visibilitychange",sync)};
 },[kind,value?.end]);
 async function save(next:any){
   lock(true);notify("");
   try{
     const data=await seal(await keyFor(room),room.room,kind,JSON.stringify(next));
     const row=await api("school/family-info",{room:room.room,kind,version,data});
     revision(row.version);set(next);error("");notify(kind==="focus"?"":"Saved");input("");tick(Date.now());return true;
   }catch{error("Save failed. Reload the record and retry.");return false}
   finally{lock(false)}
 }
 const feedback=<>{problem&&<p role="alert" className="text-rose-800">{problem} <button className="font-bold underline" onClick={()=>{revision(-1);error("");reload(n=>n+1)}}>Reload</button></p>}{status&&<p role="status" className="text-teal-800">{status}</p>}</>;
 if(version<0)return <>{feedback}{!problem&&<p role="status">Loading record…</p>}</>;
 if(kind==="health")return <>
   {child&&<form className="space-y-3" onSubmit={e=>{e.preventDefault();save([{metric,number:+number,at:Date.now()},...(value||[])].slice(0,100))}}>
     <p className="text-sm">Your parent can see your last 100 entries.</p>
     <select className={field} aria-label="Reading type" value={metric} onChange={e=>{select(e.target.value);input("")}}>{["Sleep (hours)","Water (glasses)","Activity (minutes)","Heart rate (bpm)"].map(m=><option key={m}>{m}</option>)}</select>
     <input className={field} aria-label="Reading" type="number" required placeholder="Enter reading" min={metric.startsWith("Heart")?1:0} step={metric.startsWith("Sleep")?0.1:1} max={metric.startsWith("Sleep")?24:metric.startsWith("Activity")?1440:metric.startsWith("Water")?100:400} value={number} onChange={e=>input(e.target.value)}/>
     <button className={button} disabled={busy}>Save reading</button>
   </form>}
   {feedback}
   {!value?.length&&<p>No readings recorded yet.</p>}
   {value?.map((r:any,i:number)=><article className="rounded-2xl bg-sky-50 p-4" key={i}><b>{r.metric} · {r.number}</b><p className="text-sm text-slate-600">{new Date(r.at).toLocaleString()}</p></article>)}
 </>;
 if(kind==="position")return <>
   <div className="location-scene" aria-hidden="true"><SchoolHills/><MapPin/></div>
   {value?.at?<div className="location-reading">
     <strong>{now-value.at>300000?"Outdated location":"Last shared location"}</strong>
     <p>{value.lat}, {value.lng} · ±{value.accuracy} m</p>
     <p>{new Date(value.at).toLocaleString()}</p>
     <a target="_blank" rel="noreferrer" href={"https://www.openstreetmap.org/?mlat="+value.lat+"&mlon="+value.lng}>Open in OpenStreetMap</a>
   </div>:<p>No location shared.</p>}
   {child&&<p className="text-sm">Share once with your parent. No background tracking.</p>}
   {child&&<div className="flex flex-wrap gap-2"><button disabled={busy} className={button} onClick={()=>{
     if(!navigator.geolocation)return error("This device does not support location.");
     lock(true);notify("");
     navigator.geolocation.getCurrentPosition(p=>save({lat:p.coords.latitude.toFixed(5),lng:p.coords.longitude.toFixed(5),accuracy:Math.round(p.coords.accuracy),at:p.timestamp}),()=>{error("Location unavailable. Check permission and try again.");lock(false)},{timeout:12000,maximumAge:0});
   }}><Navigation size={18}/>{busy?"Getting location…":"Share current location"}</button>
   {value?.at&&<button disabled={busy} className="p-3 font-bold text-rose-800" onClick={()=>save(null)}>Clear location</button>}</div>}
   {feedback}
 </>;
 return <><Pomodoro value={value} child={child} now={now} busy={busy} save={save}/>{feedback}</>
}

export function Contacts(){
 const [list,set]=useState<{name:string,phone:string}[]>(()=>JSON.parse(accountStore.getItem("contacts")||"[]"));
 const [problem,error]=useState("");
 const [saving,lock]=useState(false);
 const [adding,show]=useState(false);
 const [removing,confirm]=useState("");
 async function commit(next:typeof list){
   lock(true);
   try{await write("contacts",JSON.stringify(next));set(next);error("");return true}
   catch{error("Save failed. Try again.");return false}
   finally{lock(false)}
 }
 return <section className="trusted">
   <header><h2><Phone/>Trusted contacts</h2>
     {(list.length>0||adding)&&<button type="button" aria-expanded={adding} onClick={()=>{show(!adding);error("");confirm("")}}>
       {adding?<><X size={17}/>Cancel</>:<><Plus size={17}/>Add</>}
     </button>}
   </header>
   {list.length>0&&<div className="contact-grid">
     {list.map(c=><article key={c.phone}>
       <div className="contact-icon">{c.name[0].toUpperCase()}</div>
       <button type="button" className="remove-contact" aria-label={"Remove "+c.name} onClick={()=>confirm(c.phone)}><Trash2 size={16}/></button>
       <strong>{c.name}</strong><small>{c.phone}</small>
       {removing===c.phone?<div className="confirm-contact"><button disabled={saving} onClick={async()=>{if(await commit(list.filter(x=>x.phone!==c.phone)))confirm("")}}>Remove</button>
         <button onClick={()=>confirm("")}>Cancel</button></div>:
         <a aria-label={"Call "+c.name} href={"tel:"+c.phone}><Phone size={16}/>Call</a>}
     </article>)}
   </div>}
   {!list.length&&!adding&&<button className="contact-empty" onClick={()=>show(true)}><Plus size={20}/>Add a trusted contact</button>}
   {adding&&<form className="contact-form space-y-3" onSubmit={async e=>{
     e.preventDefault();const form=e.currentTarget,d=new FormData(form),name=String(d.get("contact")).trim(),phone=String(d.get("phone")).replace(/[ ()-]/g,"");
     if(!name||!/^\+?\d{7,15}$/.test(phone)||list.some(c=>c.phone===phone))return error("Enter a name and a unique 7–15 digit phone number.");
     if(await commit([...list,{name,phone}]))show(false);
   }}>
    <input className={field} autoFocus required aria-label="Contact name" name="contact" placeholder="Contact name" maxLength={60}/>
    <input className={field} type="tel" aria-label="Phone number" required name="phone" placeholder="Phone number"/>
    <label className="block text-sm"><input type="checkbox" required/> I verified this number with my contact.</label>
    <button className={button} disabled={saving}>Add contact</button>
   </form>}
   {problem&&<p role="alert">{problem}</p>}
 </section>
}
