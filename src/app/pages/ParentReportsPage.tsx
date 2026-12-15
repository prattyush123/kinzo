import {ReportCardPage} from "./ReportCardPage";
import {ParentBottomNavbar} from "../components/ParentBottomNavbar";
export function ParentReportsPage({onBack,onTabChange}:{onBack:()=>void,onTabChange:(tab:string)=>void}){
 return <><ReportCardPage onBack={onBack}/><div className="print:hidden"><ParentBottomNavbar activeTab="parent-reports" onTabChange={onTabChange}/></div></>;
}
