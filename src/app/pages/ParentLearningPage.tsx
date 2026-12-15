import {FamilyLearning} from "../components/FamilyLearning";
import {ParentBottomNavbar} from "../components/ParentBottomNavbar";
interface ParentLearningPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}
export function ParentLearningPage({onBack,onTabChange}:ParentLearningPageProps){return <main className="bg-slate-50 min-h-screen pt-4 pb-24"><button className="ml-5 text-teal-800 font-semibold" onClick={onBack}>Back</button><FamilyLearning parent /><ParentBottomNavbar activeTab="parent-learning" onTabChange={onTabChange}/></main>}
