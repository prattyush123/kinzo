import {FamilyLearning} from "../components/FamilyLearning";
import {ParentBottomNavbar} from "../components/ParentBottomNavbar";
interface ParentERPPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}
export function ParentERPPage({onBack,onTabChange}:ParentERPPageProps){return <main className="bg-slate-50 min-h-screen pt-4 pb-24"><button className="ml-5 text-teal-800 font-semibold" onClick={onBack}>Back</button><FamilyLearning parent erp/><ParentBottomNavbar activeTab="parent-erp" onTabChange={onTabChange}/></main>}
