import {useEffect,useState} from "react";
import {FamilyInfo,panel} from "../components/FamilyInfo";
import {ParentBottomNavbar} from "../components/ParentBottomNavbar";
import {currentSOS,resolveSOS} from "../../auth/family";
export function ParentEmergencyPage({onBack,onTabChange}:{onBack:()=>void,onTabChange:(t:string)=>void}){
 const [alert,setAlert]=useState<any>(),[error,fail]=useState("");
 useEffect(()=>{
   let live=true;
   async function check(){try{const data=await currentSOS();if(live){setAlert(data);fail("")}}catch{if(live)fail("Could not refresh alert status. Retrying…")}}
   check();const t=setInterval(check,3000);return()=>{live=false;clearInterval(t)};
 },[]);
 return <main className="min-h-screen space-y-4 bg-sky-50 p-4 pb-32">
  <section className={panel}><button className="font-bold text-teal-800" onClick={onBack}>Back</button>
   <h1 className="text-2xl font-bold">Family alerts</h1>
   {error?<p role="alert">{error}</p>:alert?.active?<><p>{alert.childName} · {new Date(alert.timestamp).toLocaleString()}</p>
   <button className="rounded-xl bg-rose-700 p-3 text-white" onClick={async()=>{try{await resolveSOS(alert);setAlert(null)}catch{fail("Could not resolve. Check the latest alert.")}}}>Resolve</button></>:<p>{alert?"No active in-app alerts":"Checking alerts…"}</p>}
  </section><FamilyInfo kind="position"/><ParentBottomNavbar activeTab="parent-emergency" onTabChange={onTabChange}/>
 </main>
}
