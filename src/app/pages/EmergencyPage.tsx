import {useState} from "react";
import {FamilyInfo,Contacts,panel} from "../components/FamilyInfo";
import {BottomNavbar} from "../components/BottomNavbar";
import {triggerSOS} from "../../auth/family";
import {Shield} from "lucide-react";
export function EmergencyPage({onTabChange}:{onTabChange:(t:string)=>void}){
 const [status,update]=useState("");
 const [busy,lock]=useState(false);
 return <main className="min-h-screen space-y-5 bg-gradient-to-br from-rose-50 via-white to-sky-50 px-4 pt-6 pb-44">
   <section className={panel}>
     <h1 className="flex items-center gap-3 text-2xl font-extrabold"><Shield className="text-rose-600"/>Safety Center</h1>
     <p>Alerts appear on the linked parent’s open Kinzo dashboard. This does not call emergency services.</p>
     <button className="w-full rounded-2xl bg-rose-700 p-4 font-bold text-white" disabled={busy} onClick={async()=>{
       lock(true);try{await triggerSOS();update("Alert posted. Waiting for your parent to check the dashboard.")}
       catch{update("Could not send. Check your parent link and retry.")}finally{lock(false)}
     }}>{busy?"Sending…":"Send SOS to parent"}</button>
     <p role="status">{status}</p>
   </section>
   <Contacts/><FamilyInfo kind="position"/>
   <BottomNavbar activeTab="emergency" onTabChange={onTabChange}/>
 </main>
}
