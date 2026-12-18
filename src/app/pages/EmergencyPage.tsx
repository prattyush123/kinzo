import {useEffect, useRef, useState} from "react";
import {Activity, CircleAlert, Shield, Link2, Siren} from "lucide-react";
import {FamilyInfo, Contacts} from "../components/FamilyInfo";
import {api} from "../../auth/account";
import {familyRooms, triggerSOS} from "../../auth/family";

function AlertBar({send, busy}: {send:()=>void, busy:boolean}) {
  const start=useRef<number|null>(null);
  const skipClick=useRef(false);
  const [distance,move]=useState(0);
  return <button type="button" className="sos-bar" aria-label="Send SOS to parent" disabled={busy}
    onPointerDown={e=>{
      if(!e.isPrimary||e.button!==0)return;
      skipClick.current=false;
      start.current=e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
    }}
    onPointerMove={e=>{
      if(start.current===null||!e.isPrimary)return;
      const dx=e.clientX-start.current;
      if(Math.abs(dx)>10)skipClick.current=true;
      move(Math.max(0,Math.min(dx,e.currentTarget.clientWidth-92)));
    }}
    onPointerUp={e=>{
      if(start.current===null||!e.isPrimary)return;
      const dx=e.clientX-start.current;
      start.current=null;
      move(0);
      if(Math.abs(dx)>10)skipClick.current=true;
      if(dx>=(e.currentTarget.clientWidth-92)*0.85)send();
    }}
    onPointerCancel={()=>{start.current=null;skipClick.current=true;move(0)}}
    onClick={e=>{if(!skipClick.current||e.detail===0)send()}}>
    <span className="sos-handle" style={{transform:"translateX("+distance+"px)"}}><CircleAlert/></span>
    <span style={{opacity:distance>12?0:1}}>{busy?"Sending…":"Slide for SOS"}<small>Or tap to alert your parent</small></span>
    <Siren size={34}/>
  </button>;
}

export function EmergencyPage({onTabChange}:{onTabChange:(t:string)=>void}){
  const room=familyRooms()[0]?.room;
  const [parent,setParent]=useState<string>();
  const [active,setActive]=useState(false);
  const [problem,error]=useState("");
  const [busy,lock]=useState(false);
  const [revision,recheck]=useState(0);
  useEffect(()=>{
    let live=true, timer:number;
    async function refresh(){
      try{
        const [links,status]=room?await Promise.all([
          api("school/links",{room}),api("school/sos-status",{room})
        ]):[[],{}];
        if(!live)return;
        const linked=links.find((link:{role:string})=>link.role==="parent");
        setParent(linked?linked.name||"Parent":"");
        setActive(!!status.id);
        error("");
      }catch{if(live)error("Could not check the parent link. Retrying…")}
      finally{if(live)timer=window.setTimeout(refresh,4000)}
    }
    if(!busy)refresh();
    return ()=>{live=false;clearTimeout(timer)};
  },[room,busy,revision]);
  const [failed,setFailed]=useState("");
  async function send(){
    if(busy)return;
    lock(true);setFailed("");
    try{await triggerSOS();setActive(true)}
    catch(e){setFailed(e instanceof Error?e.message:"SOS failed. Tap to retry.")}
    finally{lock(false)}
  }
  return <main className="safety">
    <div className="safety-content">
      <div className="safety-top">
        <section className="safety-hero">
          <h1><Shield/>Safety Center</h1>
          <div className="safety-row">
            <Link2/>
            {problem?<button onClick={()=>recheck(n=>n+1)}>Retry connection</button>:
              parent===undefined?"Checking connection…":parent?<span>{parent}<small>Parent connected</small></span>:
              <button onClick={()=>onTabChange("profile")}>Link a parent in Profile</button>}
            {parent&&!problem&&<i/>}
          </div>
          <div className="safety-row" role="status">
            <Activity/>
            <span>{problem||(active?"SOS sent · Awaiting resolution":"Parent dashboard alerts")}
              <small>Your parent must open Kinzo. This won’t call emergency services.</small>
            </span>
          </div>
        </section>
        <AlertBar send={send} busy={busy}/>
        {failed&&<p role="alert">{failed}</p>}
      </div>
      <Contacts/>
      <FamilyInfo kind="position"/>
    </div>
  </main>;
}
