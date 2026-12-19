import {useStudent} from "../components/useStudent";
import {familyRooms} from "../../auth/family";
import {MapPin,BookOpen,Timer,HeartPulse,ChartNoAxesCombined,Users,AlertCircle,CalendarDays,UserPlus,GraduationCap} from "lucide-react";
import {usePublishedMarks} from "../components/usePublishedMarks";
import {localDate,monthSummary} from "../data/academic.mjs";
import {Actions,Bars,DeskAction,SchoolPanel,Shortcut,Welcome} from "../components/Dashboard";

interface ParentHomePageProps {
  onTabChange:(tab:string)=>void;
  onLogout:()=>void;
  userName?:string|null;
  onNavigateToLocation?:()=>void;
  onNavigateToReportCard?:()=>void;
}

export function ParentHomePage({onTabChange:go,userName,onNavigateToLocation}:ParentHomePageProps){
  const rooms=familyRooms();
  const [selected,select]=useStudent();
  const student=rooms.find(r=>r.room===selected)||rooms[0];
  const {rows,marks,error,loading}=usePublishedMarks(student?.room);
  const grade=rows.find(r=>r.category==="Enrolment")?.details;
  const attendance=monthSummary(rows,localDate().slice(0,7));
  const points=marks.slice(0,7).reverse().map(m=>({
    label:new Date(m.date+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}),
    detail:m.subject+" · "+m.assessment.replaceAll("-"," ")+" · "+m.score+" / "+m.max,
    value:m.score*100/m.max
  }));
  return <main className="desk">
    <Welcome name={userName}>
      {rooms.length>1&&<select className="desk-select" aria-label="Student" value={student.room} onChange={e=>select(e.target.value)}>
        {rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}
      </select>}
      <button className="desk-primary" onClick={()=>go("parent-erp")}><BookOpen size={18}/><span>Open ERP</span></button>
    </Welcome>
    {error&&<p role="alert">{error}</p>}
    <div className="desk-board">
      {student?<div className="desk-pair" key={student.room}>
        <section className="desk-feature">
          <div className="desk-row"><h2>Latest result</h2><Shortcut label="Reports" go={()=>go("parent-reports")}/></div>
          {marks.length?<><div className="desk-number">{marks[0].score+" / "+marks[0].max}<small>{marks[0].subject}</small></div>
            {points.length===1?<div className="desk-result">
              <div><span>{marks[0].assessment.replaceAll("-"," ")} · {points[0].label}</span><b>{Math.round(points[0].value)}%</b></div>
              <div aria-hidden="true"><i style={{width:points[0].value+"%"}}/></div>
            </div>:<Bars label="Recent results by date" points={points} limit={100}/>}</>:
            <p className="desk-fallback">{loading?"Checking results…":error?"Results unavailable":"No marks yet"}</p>}
        </section>
        <section className="desk-feature">
          <div className="desk-row"><h2>Attendance</h2><span>{new Date().toLocaleDateString("en-GB",{month:"long"})}</span></div>
          <SchoolPanel student title={student.name} subtitle={grade||"Linked student"}>
            <div className="desk-roll">
              {attendance.percentage===null?
                <span>{loading?"Checking attendance…":error?"Attendance unavailable":"No attendance recorded this month"}</span>:
                <><b>{attendance.percentage}%</b>
                  <span>{attendance.present} present · {attendance.late} late · {attendance.absent} absent</span></>}
            </div>
          </SchoolPanel>
        </section>
      </div>:<section className="desk-connect">
        <SchoolPanel title="Connect a child" subtitle="Family access"/>
        <div><p>Enter the student code from your child’s Home or Profile page.</p>
          <button className="kinzo-cta" onClick={()=>go("parent-erp")}><UserPlus size={19}/>Connect a child</button></div>
      </section>}
      <Actions title="Learning">
        <DeskAction label="Learning progress" icon={GraduationCap} go={()=>go("parent-learning")}/>
        <DeskAction label="Growth Timeline" icon={CalendarDays} go={()=>go("growth-timeline")}/>
        <DeskAction label="Focus time" icon={Timer} go={()=>go("parent-screentime")}/>
        {!student&&<DeskAction label="Reports" icon={ChartNoAxesCombined} go={()=>go("parent-reports")}/>}
      </Actions>
      <Actions title="Family">
        <DeskAction label="Health & Activity" icon={HeartPulse} go={()=>go("parent-health")}/>
        <DeskAction label="Location" icon={MapPin} go={onNavigateToLocation||(()=>go('parent-emergency'))}/>
        <DeskAction label="SOS Status" icon={AlertCircle} go={()=>go("parent-emergency")}/>
        <DeskAction label="Parent Community" icon={Users} go={()=>go("parent-community")}/>
      </Actions>
    </div>
  </main>
}
