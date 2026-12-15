import {SOSButton} from "../components/SOSButton";
import {FamilyInfo} from "../components/FamilyInfo";
import {ParentBottomNavbar} from "../components/ParentBottomNavbar";
import {ArrowLeft} from "lucide-react";
export function ScreenTimePage({onBack,onTabChange}:{onBack:()=>void,onTabChange?:(tab:string)=>void,childName?:string}){
 return <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 px-3 pt-4 pb-28">
   <div className="mx-auto mb-4 flex max-w-md items-center justify-between"><button onClick={onBack} className="flex gap-2 rounded-full bg-white p-3 font-bold shadow-sm"><ArrowLeft/>Back</button>{!onTabChange&&<SOSButton inline/>}</div>
   <FamilyInfo kind="focus"/>
   {onTabChange&&<ParentBottomNavbar onTabChange={onTabChange} activeTab="parent-home"/>}
 </main>
}
