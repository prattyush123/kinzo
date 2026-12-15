import {ChildAIChatPage} from "./ChildAIChatPage";
export function ParentAIChatPage({onBack,userName}:{onBack:()=>void,userName?:string|null,onTabChange:(tab:string)=>void}) {
  return <ChildAIChatPage userName={userName} onBack={onBack}/>;
}
