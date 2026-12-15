import {FamilyLearning} from "../components/FamilyLearning";
import {ParentBottomNavbar} from "../components/ParentBottomNavbar";
interface ParentERPPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}
export function ParentERPPage({onBack,onTabChange}:ParentERPPageProps){
  return <main className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pt-5 pb-28">
    <FamilyLearning parent erp onBack={onBack}/>
    <ParentBottomNavbar activeTab="parent-erp" onTabChange={onTabChange}/>
  </main>
}
