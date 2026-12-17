import {useStudent} from "../components/useStudent";
import {familyRooms} from "../../auth/family";
import {MapPin,BookOpen,Timer,HeartPulse,ChartNoAxesCombined,Users,ChevronRight,AlertCircle,CalendarDays} from "lucide-react";
import {SchoolHills} from "../components/KinzoBrand";
import {usePublishedMarks} from "../components/usePublishedMarks";
import {localDate,monthSummary} from "../data/academic.mjs";

interface ParentHomePageProps {
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  userName?: string | null;
  onNavigateToLocation?: () => void;
  onNavigateToReportCard?: () => void;
}

export function ParentHomePage({ onTabChange, onLogout, userName, onNavigateToLocation, onNavigateToReportCard }: ParentHomePageProps) {
  const rooms=familyRooms();
  const [selected,select]=useStudent();
  const student=rooms.find(r=>r.room===selected)||rooms[0];
  const childName=student?.name||"Connect a child";

  const {rows,marks,error,loading}=usePublishedMarks(student?.room);
  const childGrade=student?(rows.find(r=>r.category==="Enrolment")?.details||"Linked student"):"Open ERP to get started";
  const attendance=monthSummary(rows,localDate().slice(0,7));

  const actions=[
    ["Open ERP","Marks, notices & attendance",BookOpen,()=>onTabChange("parent-erp")],
    ["Reports","View results",ChartNoAxesCombined,()=>onTabChange("parent-reports")],
    ["Focus time","View the Pomodoro timer",Timer,()=>onTabChange("parent-screentime")],
    ["Health & Activity","View manual readings",HeartPulse,()=>onTabChange("parent-health")],
    ["Location","Last shared",MapPin,onNavigateToLocation],
    ["SOS Status","Check family alerts",AlertCircle,()=>onTabChange("parent-emergency")],
    ["Growth Timeline","School milestones",CalendarDays,()=>onTabChange("growth-timeline")],
    ["Parent Community","Preview discussions",Users,()=>onTabChange("parent-community")]
  ] as const;
  return <>
    <section className="k-welcome k-family">
      <div className="k-sky">
        <SchoolHills/>
        <p>Welcome, {userName||"Parent"}</p>
        {rooms.length>1?<select aria-label="Student" value={selected} onChange={e=>select(e.target.value)}>
          {rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}
        </select>:<h1>{childName}</h1>}
        <strong>{childGrade}</strong>
      </div>
      {error&&<p role="alert">{error}</p>}
      {loading?<p role="status">Loading school records...</p>:student?<div className="k-summary">
        <button onClick={()=>onTabChange("parent-erp")}>Latest result<strong>{marks.length?marks[0].score+" / "+marks[0].max:"—"}</strong><span>{marks[0]?.subject||"No marks yet"}</span></button>
        <button onClick={()=>onTabChange("parent-erp")}>Attendance<strong>{attendance.percentage===null?"—":attendance.percentage+"%"}</strong><span>This month</span></button>
        <button className="k-action" onClick={()=>onTabChange("parent-learning")}>Learning progress <ChevronRight size={18}/></button>
      </div>:<div className="k-start"><h2>Link your child’s account</h2><p>Use the student code from their Home or Profile page to see school updates here.</p><button className="k-action" onClick={()=>onTabChange("parent-erp")}>Connect a child <ChevronRight size={18}/></button></div>}
    </section>
    <div className="k-home-grid k-family-grid">
      {actions.map(([name,description,Icon,go])=><button key={name} onClick={go}>
        <span><Icon/></span><div><strong>{name}</strong><p>{description}</p></div><ChevronRight size={18}/>
      </button>)}
    </div>
  </>;
}
