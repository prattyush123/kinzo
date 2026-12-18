import {ArrowLeft, Shield, ShieldAlert, Check} from "lucide-react";
import {FamilyInfo} from "../components/FamilyInfo";
import type {useFamilyAlert} from "../components/ParentSOSAlert";

export function ParentEmergencyPage({onBack,alert,error,busy,resolve}:ReturnType<typeof useFamilyAlert>&{onBack:()=>void}){
 return <main className="safety">
   <div className="safety-content family-safety">
     <section className="safety-hero">
       <button className="safety-back" onClick={onBack}><ArrowLeft size={18}/>Back</button>
       <h1><Shield/>Family alerts</h1>
       {error&&<p role="alert">{error}</p>}
       {alert?.active?<><div className="safety-row"><ShieldAlert/><span>{alert.childName} sent an SOS<small>{new Date(alert.timestamp).toLocaleString()}</small></span></div>
         <button className="kinzo-cta w-full" disabled={busy} onClick={resolve}><Check size={18}/>{busy?"Resolving…":"Resolve Emergency"}</button></>:
         !error&&<div className="safety-row"><Shield/>{alert?"No active alerts":"Checking alerts…"}</div>}
     </section>
     <FamilyInfo kind="position" fixedRoom={alert?.active?alert.room:undefined}/>
   </div>
 </main>;
}
