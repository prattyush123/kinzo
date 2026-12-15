import {FamilyInfo} from "../components/FamilyInfo";
import {BottomNavbar} from "../components/BottomNavbar";
export function HealthPage({onTabChange}:{onTabChange:(t:string)=>void,onNavigateToHealthChart:()=>void}){
 return <main className="min-h-screen bg-sky-50 p-4 pb-44"><FamilyInfo kind="health"/><BottomNavbar activeTab="health" onTabChange={onTabChange}/></main>
}
