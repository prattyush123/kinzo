import {SchoolChat} from "./TeacherChatPage";
import {FamilyLearning} from "../components/FamilyLearning";
import {ParentBottomNavbar} from "../components/ParentBottomNavbar";
interface ParentERPPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}
export function ParentERPPage({onBack,onTabChange}:ParentERPPageProps){
  return <main className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pt-5 pb-28">
    <FamilyLearning parent erp onBack={onBack}/>
    <details className="mx-auto mt-5 max-w-2xl px-4"><summary className="cursor-pointer rounded-2xl bg-white p-4 font-bold text-teal-800 shadow-sm">School messages</summary><SchoolChat/></details>
    <ParentBottomNavbar activeTab="parent-erp" onTabChange={onTabChange}/>
  </main>
}
