import {ReportCardPage} from "./ReportCardPage";
export function ParentReportsPage({onBack,onTabChange}:{onBack:()=>void,onTabChange:(tab:string)=>void}){
 return <><ReportCardPage onBack={onBack}/></>;
}
