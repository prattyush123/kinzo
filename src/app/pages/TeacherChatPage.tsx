import {useStudent} from "../components/useStudent";
import {useState,useEffect,useRef} from "react";
import {ArrowLeft,Send} from "lucide-react";
import {api,currentProfile} from "../../auth/account";
import {familyRooms,keyFor} from "../../auth/family";
import {open,seal} from "../../auth/crypto.mjs";

const labels={child:"Student",admin:"School",parent:"Parent"};
export function SchoolChat(){
  const rooms=familyRooms().filter(r=>!(r as any).demoId);
  const [choice,choose]=useStudent();
  const room=rooms.find(r=>r.room===choice)||rooms[0];
  if(!room)return <p className="p-5">Connect a student first.</p>;
  return <section className="mx-auto mt-4 max-w-2xl rounded-[28px] bg-white p-5 shadow-sm">
    <h2 className="text-xl font-extrabold">School messages</h2>
    <p className="my-2 text-sm text-slate-600">Shared with the student, linked parent and school. Messages stay in this record.</p>
    {rooms.length>1?<select aria-label="Message student" className="w-full rounded-xl border p-3" value={room.room} onChange={e=>choose(e.target.value)}>
      {rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}
    </select>:<strong>{room.name}</strong>}
    <Thread key={room.room} room={room}/>
  </section>;
}
function Thread({room}:{room:ReturnType<typeof familyRooms>[number]}){
  const role=currentProfile()!.role;
  const [items,setItems]=useState<any[]>([]),[text,setText]=useState("");
  const [status,setStatus]=useState("Loading messages…"),[saving,setSaving]=useState(false);
  const [failure,fail]=useState("");
  const nonce=useRef(crypto.randomUUID());
  const list=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    let live=true,after=0,timer:number;
    async function receive(){
      let delay=1800;
      try{
        const rows=await api("school/chat",{room:room.room,after});
        if(!live)return;
        if(rows.length){
          const key=await keyFor(room);
          const fresh=await Promise.all(rows.map(async r=>({...r,text:await open(key,room.room,"chat/"+r.role+"/"+r.nonce,r.data)})));
          if(!live)return;
          const box=list.current;
          const bottom=!after||!box||box.scrollHeight-box.clientHeight-box.scrollTop<65;
          after=rows.at(-1).id;
          setItems(old=>old.concat(fresh));
          if(bottom)requestAnimationFrame(()=>{if(box)box.scrollTop=box.scrollHeight});
          if(rows.length===100)delay=0;
        }
        setStatus(after?"":"No messages yet.");
      }catch(e){if(live)setStatus(e instanceof Error?e.message:"Could not refresh. Retrying…")}
      finally{if(live)timer=window.setTimeout(receive,delay)}
    }
    receive();return()=>{live=false;clearTimeout(timer)};
  },[room.room]);
  return <>
    <div className="my-3 max-h-80 space-y-3 overflow-y-auto rounded-2xl bg-slate-50 p-3" role="log" ref={list}>
      {status&&<p className="text-sm text-slate-600">{status}</p>}
      {items.map(m=><article key={m.id} className={"w-fit max-w-[90%] rounded-2xl p-3 "+(role===m.role?"ml-auto bg-emerald-100":"bg-sky-100")}>
        <small className="font-semibold">{labels[m.role]} · {new Date(m.stamp).toLocaleString()}</small>
        <p className="whitespace-pre-wrap break-words">{m.text}</p>
      </article>)}
    </div>
    <form className="flex gap-2" onSubmit={async e=>{
      e.preventDefault();if(!text.trim()||saving)return;
      setSaving(true);fail("");
      try{
        const data=await seal(await keyFor(room),room.room,"chat/"+role+"/"+nonce.current,text.trim());
        await api("school/chat",{room:room.room,nonce:nonce.current,data,after:items.at(-1)?.id||0});
        setText("");nonce.current=crypto.randomUUID();
      }catch{fail("Delivery unconfirmed. Send again to retry.")}
      finally{setSaving(false)}
    }}>
      <input aria-label="Message" className="min-w-0 flex-1 rounded-xl border p-3" placeholder="Write a message" disabled={saving} value={text} maxLength={1200} onChange={e=>{nonce.current=crypto.randomUUID();setText(e.target.value)}}/>
      <button disabled={!text.trim()||saving} className="flex items-center gap-2 rounded-xl bg-teal-800 px-4 text-white disabled:opacity-60"><Send size={16}/>{saving?"Sending…":"Send"}</button>
    </form>
    {failure&&<p role="alert">{failure}</p>}
  </>;
}
export function TeacherChatPage({onBack}:{onBack:()=>void,teacher:any}){
 return <main className="min-h-screen bg-gradient-to-br from-sky-50 to-emerald-50 p-4 pb-40"><button className="flex gap-2 rounded-full bg-white p-3 font-bold" onClick={onBack}><ArrowLeft/>Back to ERP</button><SchoolChat/></main>
}
