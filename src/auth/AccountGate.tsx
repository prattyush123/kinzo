import {useState,useEffect} from "react";
import {lazy,Suspense} from "react";
const App=lazy(()=>import("../app/App"));
import {LoginPage} from "../app/pages/LoginPage";
import {type Profile} from "./account";
export function AccountGate(){
  const [profile,setProfile]=useState<Profile|null>(null);
  const [register,setRegister]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  useEffect(()=>{const failed=()=>setError("Your changes could not be saved. Please check your connection and sign in again.");window.addEventListener("kinzo-save-failed",failed);return()=>window.removeEventListener("kinzo-save-failed",failed)},[]);
  if(profile)return <>{error&&<div role="alert" className="p-3 bg-red-100">{error}</div>}<Suspense fallback={<p role="status" className="p-6 font-semibold text-teal-800">Opening your dashboard…</p>}><App profile={profile}/></Suspense></>;
  return <LoginPage onLogin={setProfile}/>;
}
