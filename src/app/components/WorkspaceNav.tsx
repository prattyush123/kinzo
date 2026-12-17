import {Home,BookOpen,GraduationCap,User,AlertCircle,Settings,Bot,BarChart3,Bell} from "lucide-react";
import {useEffect,useState} from "react";
import {schoolNotifications} from "../../auth/family";
import {accountStore} from "../../auth/account";
import {KinzoBrand} from "./KinzoBrand";
import {SOSButton} from "./SOSButton";

const studentTabs=[
  ["home","Home",Home],["learning","Learning",GraduationCap],["erp","ERP",BookOpen],
  ["emergency","Emergency",AlertCircle],["profile","Profile",User]
] as const;
const parentTabs=[
  ["parent-home","Home",Home],["parent-erp","ERP",BookOpen],["parent-reports","Reports",BarChart3],
  ["parent-chat","Ava Chat",Bot],["parent-settings","Settings",Settings]
] as const;

function Notices({open}:{open:()=>void}){
  const [count,setCount]=useState(0);
  useEffect(()=>{
    let live=true,timer:number;
    async function refresh(){
      try{
        const items=await schoolNotifications();
        const read=Number(accountStore.getItem("notifications-read-to")||0);
        if(live)setCount(items.filter(n=>n.id>read).length);
      }catch{/* The feed provides a retry action. */}
      finally{if(live)timer=window.setTimeout(refresh,5000)}
    }
    refresh();return()=>{live=false;clearTimeout(timer)};
  },[]);
  return <button aria-label="Notifications" title={count+" unread updates"} onClick={open}><Bell size={20}/>{count>0&&<b>{count}</b>}</button>
}

export function WorkspaceNav({active,go,parent=false}:{active:string,go:(id:string)=>void,parent?:boolean}){
 const tabs=parent?parentTabs:studentTabs;
 const section=active==="parent-learning"?"parent-erp":active;
 return <header className="k-header print:hidden"><div>
    <KinzoBrand role={parent?"Parent":"Student"}/>
    <nav className="k-tabs" aria-label={parent?"Parent dashboard":"Student dashboard"}>
      {tabs.map(([id,label,Icon])=><button key={id} aria-current={id===section?"page":undefined} onClick={()=>go(id)}>
         <Icon size={20}/><span>{label}</span>
      </button>)}
    </nav>
    <div className="k-tools">
      {parent?<><button aria-label="Family safety" onClick={()=>go("parent-emergency")}><AlertCircle size={19}/>Safety</button>
        <Notices key={active} open={()=>go("parent-notifications")}/></>:
        <><button aria-label="Ask Ava" onClick={()=>go("child-ai-chat")}><Bot size={20}/>Ava</button><SOSButton inline/></>}
    </div>
 </div></header>
}
