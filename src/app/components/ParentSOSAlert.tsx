import {useEffect,useState} from "react";
import {AlertTriangle,ChevronRight} from "lucide-react";
import {currentSOS,resolveSOS} from "../../auth/family";

type Alert = {active:false}|{active:true;id:string;room:string;childName:string;timestamp:string};

export function useFamilyAlert(){
  const [alert,setAlert]=useState<Alert>();
  const [error,fail]=useState(""),[busy,lock]=useState(false);
  useEffect(()=>{
    let live=true,timer:number;
    async function check(){
      try{
        const data=await currentSOS();
        if(live){setAlert(data);fail("")}
      }catch{if(live)fail("Could not refresh alerts. Retrying…")}
      finally{if(live)timer=window.setTimeout(check,3000)}
    }
    if(!busy)check();
    return()=>{live=false;clearTimeout(timer)};
  },[busy]);
  async function resolve(){
    if(!alert?.active||busy)return;
    lock(true);
    try{await resolveSOS(alert);setAlert({active:false})}
    catch{fail("Could not resolve. Check the latest alert.")}
    finally{lock(false)}
  }
  return {alert,error,busy,resolve};
}

export function ParentSOSAlert({childName,onOpen}:{childName:string;onOpen:()=>void}){
  return <div className="sos-banner" role="alert">
    <button onClick={onOpen}>
      <AlertTriangle size={28}/>
      <span><strong>Emergency alert</strong><span>from {childName}</span></span>
      <ChevronRight/>
    </button>
  </div>;
}
