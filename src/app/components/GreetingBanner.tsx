import {useState} from "react";
import {Copy,Check,BookOpen,GraduationCap} from "lucide-react";
import {accountStore} from "../../auth/account";
import {useLearning} from "../contexts/LearningContext";
import {SchoolHills} from "./KinzoBrand";

export function GreetingBanner({userName}:{userName?:string|null}){
  const {subjects}=useLearning();
  const lessons=subjects.flatMap(s=>s.courses.flatMap(c=>c.lessons));
  const completed=lessons.filter(l=>l.completed).length;
  const started=subjects.filter(s=>s.courses.some(c=>c.lessons.some(l=>l.completed))).length;
  const code=accountStore.getItem("student-code");
  const [message,setMessage]=useState("");
  const hour=new Date().getHours();
  const greeting=hour<12?"Good morning":hour<18?"Good afternoon":"Good evening";
  async function copy(){
    try{await navigator.clipboard.writeText(code!);setMessage("Copied")}
    catch{setMessage("Select the code to copy it manually.")}
  }
  return <section className="k-welcome">
    <div className="k-sky">
      <SchoolHills/>
      <p>{new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</p>
      <h1>{greeting},<br/>{userName||"Student"}!</h1>
    </div>
    <div className="k-summary">
      <div><BookOpen/><p>Lessons done<strong>{completed} <small>/ {lessons.length}</small></strong></p></div>
      <div><GraduationCap/><p>Subjects started<strong>{started} <small>/ {subjects.length}</small></strong></p></div>
      {code&&<div className="k-code"><p>Student code<strong>{code}</strong></p>
        <button onClick={copy} aria-label="Copy student connection code">{message==="Copied"?<Check/>:<Copy/>}</button>
        {message&&<span role="status">{message}</span>}</div>}
    </div>
  </section>
}
