import {useState} from "react";
import {Copy,Check,Timer,BookOpen,HeartPulse,ClipboardList,Users,ArrowUpRight,CalendarDays,Plus} from "lucide-react";
import {accountStore} from "../../auth/account";
import {useLearning} from "../contexts/LearningContext";
import {localDate} from "../data/academic.mjs";
import {readGoals} from "./DreamToSkillCard";
import {Actions,Bars,DeskAction,Pass,Shortcut,Welcome} from "./Dashboard";

const shortNames:Record<string,string>={
  Mathematics:"Maths",Science:"Sci", "Social Science":"Social",History:"Hist",
  "Computer Science":"CS","Creative Writing":"Writing","Art & Design":"Art"
};

function Progress(){
  const {subjects}=useLearning();
  const [period,setPeriod]=useState("subject");
  const lessons=subjects.flatMap(s=>s.courses.flatMap(c=>c.lessons));
  const completed=lessons.filter(l=>l.completed);
  const week=period==="week";
  const points=week?Array.from({length:7},(_,i)=>{
    const d=new Date();
    d.setDate(d.getDate()+i-6);
    const value=completed.filter(l=>l.completedAt&&localDate(new Date(l.completedAt))===localDate(d)).length;
    return {label:d.toLocaleDateString("en",{weekday:"short"}),value,
      detail:d.toLocaleDateString("en-GB",{day:"numeric",month:"short"})+" · "+value+" completed"};
  }):subjects.map(s=>{
    const all=s.courses.flatMap(c=>c.lessons);
    const done=all.filter(l=>l.completed).length;
    return {label:shortNames[s.name]||s.name,value:all.length?100*done/all.length:0,
      detail:s.name+" · "+done+" of "+all.length+" lessons"};
  });
  const count=week?points.reduce((sum,p)=>sum+p.value,0):completed.length;
  return <section className="desk-feature">
    <div className="desk-row"><h2>Lessons completed</h2>
      <select aria-label="Group lesson progress" value={period} onChange={e=>setPeriod(e.target.value)}>
        <option value="subject">By subject</option><option value="week">Last 7 days</option>
      </select>
    </div>
    <div className="desk-number">{count}<small>{week?" in 7 days":" / "+lessons.length}</small></div>
    <Bars key={period} points={points} label="Lesson progress" limit={week?undefined:100}/>
  </section>
}

function StudentPass({name,go}:{name:string,go:()=>void}){
  const code=accountStore.getItem("student-code");
  const [message,setMessage]=useState("");
  async function copy(){
    try{await navigator.clipboard.writeText(code!);setMessage("Copied")}
    catch{setMessage("Select and copy the code.")}
  }
  return <section className="desk-feature">
    <div className="desk-row"><h2>Student pass</h2><Shortcut label="Profile" go={go}/></div>
    <Pass title={name} subtitle="Kinzo">
      {code&&<div className="desk-code"><div><small aria-live="polite">{message||"Student code"}</small>
        <code>{code}</code></div>
        <button aria-label="Copy student connection code" onClick={copy}>{message==="Copied"?<Check/>:<Copy/>}</button>
      </div>}
    </Pass>
  </section>
}

function Schedule({open}:{open:()=>void}){
  const [offset,setOffset]=useState(0);
  const day=new Date();
  day.setDate(day.getDate()+offset);
  const tasks:{time:string,activity:string}[]=JSON.parse(accountStore.getItem("schedule")||"{}")[day.toLocaleDateString("en-US",{weekday:"short"})]||[];
  return <section className="desk-list">
    <div className="desk-row">
      <button className="desk-heading" onClick={open}><strong>Timetable</strong><ArrowUpRight size={16}/></button>
      <select aria-label="Schedule day" value={offset} onChange={e=>setOffset(+e.target.value)}>
        <option value={0}>Today</option><option value={1}>Tomorrow</option>
      </select>
    </div>
    {tasks.length?tasks.slice(0,4).map((task,i)=>
      <button className="desk-task" key={i} onClick={open}><time>{task.time}</time><strong>{task.activity}</strong></button>
    ):<div className="desk-empty"><CalendarDays size={26}/><p>No plans {offset?"tomorrow":"today"}</p><button onClick={open}><Plus size={16}/>Plan a session</button></div>}
  </section>
}

export function StudentHome({userName,go}:{userName?:string|null,go:(id:string)=>void}){
  const goals=readGoals();
  return <main className="desk">
    <Welcome name={userName}><button className="desk-primary" onClick={()=>go("screentime")}><Timer size={19}/><span>Focus time</span></button></Welcome>
    <div className="desk-board">
      <div className="desk-pair">
        <Progress/>
        <StudentPass name={userName||"Student"} go={()=>go("profile")}/>
      </div>
      <Schedule open={()=>go("ai-study-planner")}/>
      <Actions title="Study tools">
        <DeskAction icon={BookOpen} label="Dream to Skill" detail={goals.length?goals.filter(g=>g.completed).length+" of "+goals.length+" goals":undefined} go={()=>go("dreamtoskill")}/>
        <DeskAction icon={ClipboardList} label="Assignments" go={()=>go("assignments")}/>
        <DeskAction icon={Users} label="Study Room" go={()=>go("studyroom")}/>
        <DeskAction icon={HeartPulse} label="Wellbeing" go={()=>go("healthchart")}/>
      </Actions>
    </div>
  </main>
}
