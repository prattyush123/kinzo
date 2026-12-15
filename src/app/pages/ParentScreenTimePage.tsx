import {FamilyInfo} from "../components/FamilyInfo";
import {ParentBottomNavbar} from "../components/ParentBottomNavbar";
import {ArrowLeft} from "lucide-react";
export function ParentScreenTimePage({onBack,onTabChange}:{onBack:()=>void,onTabChange?:(tab:string)=>void,childName?:string}){
 return <main className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 px-4 pt-5 pb-36">
   <div className="mx-auto mb-4 max-w-lg"><button onClick={onBack} className="flex gap-2 rounded-full bg-white p-3 font-bold shadow-sm"><ArrowLeft/>Back</button></div>
   <FamilyInfo kind="focus"/>
   {onTabChange&&<ParentBottomNavbar onTabChange={onTabChange} activeTab="parent-home"/>}
 </main>
}
