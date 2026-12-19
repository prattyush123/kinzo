import {Actions,Bars,DeskAction,SchoolPanel,Shortcut,Welcome} from "../components/Dashboard";
import {KinzoBrand} from "../components/KinzoBrand";
import {LayoutDashboard,ClipboardCheck,BookOpenCheck,ChartNoAxesColumn,Settings2} from "lucide-react";
import {MarkHistory} from "../components/MarkHistory";
import {SchoolChat} from "./TeacherChatPage";
import {readSchoolUpdates} from "../../auth/family";
import {parseMarks,localDate,currentRecords,publishedMarks} from "../data/academic.mjs";
import {SchoolRecords,linkedStudents,publishBatch,publishSchoolRecord} from "../components/SchoolRecords";
import {currentProfile} from "../../auth/account";
import { accountStore,write } from "../../auth/account";
import { useState, useEffect, useRef } from 'react';
import { Users, Calendar, FileText, Megaphone, ShieldAlert, BarChart3, Upload, MessageSquare, Menu, X, LogOut, Bell, Search, GraduationCap, Server, Plus, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { AdminAttendanceManager } from '../components/AdminAttendanceManager';
import { AdminStudentConnector } from '../components/AdminStudentConnector';
import { AdminAssignmentsManager } from '../components/AdminAssignmentsManager';

interface AdminDashboardProps {
  onLogout: () => void;
  userName?: string | null;
  userId?: string | null;
  onNavigateToAnalytics?: () => void;
  onNavigateToPlugins?: () => void;
}

type AdminTab = 'overview' | 'messages' | 'students' | 'attendance' | 'results' | 'assignments' | 'communications';

export function AdminDashboard({ onLogout, userName, userId, onNavigateToAnalytics, onNavigateToPlugins }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const content=useRef<HTMLElement>(null);
  const menuToggle=useRef<HTMLButtonElement>(null);

  useEffect(()=>{
    const main=content.current;
    if(!sidebarOpen||!main)return;
    main.inert=true;
    return ()=>{
      main.inert=false;
      menuToggle.current?.focus();
    };
  },[sidebarOpen]);
  
  useEffect(()=>{
    function close(e:KeyboardEvent){
      if(e.key==="Escape"){setSidebarOpen(false);setActiveModal("none")}
    }
    window.addEventListener("keydown",close);
    return()=>window.removeEventListener("keydown",close);
  },[]);
  // Generate school ID and admin ID from user
  const adminId = userId || 'admin_demo';
  const schoolId = `school_${adminId}`;
  
  // App-wide admin state
  const roster=()=>linkedStudents().map(r=>({id:r.room,name:r.name+(r.demoId?" · Demo":""),class:r.classSection||"",roll:r.rollNumber||""}));
  const [students,setStudents]=useState(roster);
  useEffect(()=>{const update=()=>setStudents(roster());window.addEventListener("kinzo-roster",update);return()=>window.removeEventListener("kinzo-roster",update)},[]);

  
  // Modals for Quick Actions
  const [activeModal, setActiveModal] = useState<'none' | 'upload' | 'broadcast' | 'discipline' | 'smart-plan'>('none');

  const menuItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'analytics', label: 'Platform Analytics', icon: BarChart3, isExternal: true, action: onNavigateToAnalytics },
    { id: 'plugins', label: 'Plugin Settings', icon: Settings2, isExternal: true, action: onNavigateToPlugins },
    { id: 'students', label: 'Student Database', icon: Users },
    { id: 'attendance', label: 'Attendance Entry', icon: Calendar },
    { id: 'results', label: 'Marks & Results', icon: FileText },
    { id: 'assignments', label: 'Assignments Hub', icon: ClipboardCheck },
    { id: 'messages', label: 'School messages', icon: MessageSquare },
    { id: 'communications', label: 'Announcements', icon: Megaphone },
  ];

  return (
    <div className="k-admin min-h-screen flex" data-tab={activeTab}>
      <Toaster position="top-center" />
      
      {/* Navigation drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      {sidebarOpen&&<motion.aside data-open="true" aria-label="Admin menu"
        initial={{x:"-100%"}} animate={{x:0}} transition={{duration:0.18}}
        className="fixed top-0 left-0 h-screen w-72 bg-white border-r border-slate-200 z-50 flex flex-col"
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <KinzoBrand role="Admin"/>
          <button autoFocus aria-label="Close menu" onClick={() => setSidebarOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 ml-2">Main Menu</div>
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && !item.isExternal;
            return (
              <button
                key={item.id} aria-current={isActive?"page":undefined}
                onClick={() => {
                  if (item.isExternal && item.action) {
                    item.action();
                  } else {
                    setActiveTab(item.id as AdminTab);
                  }
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${
                  isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </motion.aside>}

      {/* Main Content */}
      <main ref={content} className="flex-1 flex flex-col min-w-0 overflow-hidden h-dvh">
        {/* Header */}
        <header className="k-schoolbar">
          <button ref={menuToggle} aria-label="Open menu" aria-expanded={sidebarOpen} onClick={()=>setSidebarOpen(true)}><Menu/></button>
          <KinzoBrand role="Admin"/>
          <nav className="k-tabs" aria-label="School dashboard">
            {([["overview","Home"],["students","Students"],["attendance","Attendance"],["results","Marks"],["assignments","Assignments"]] as const).map(([id,title])=>
              <button key={id} aria-current={activeTab===id?"page":undefined} onClick={()=>setActiveTab(id)}>{title}</button>
            )}
          </nav>
          <h2>{activeTab==="overview"?"School dashboard":menuItems.find(i=>i.id===activeTab)?.label}</h2>
          <div className="k-account"><span>{userName||"Administrator"}</span><b>{(userName||"A").slice(0,1).toUpperCase()}</b></div>
        </header>

        {/* Content Area */}
        <div key={activeTab} className="k-schoolbody flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {activeTab==="messages"&&<SchoolChat/>}
            {activeTab === 'overview' && <AdminOverview userName={userName} onAction={setActiveModal} go={setActiveTab} analytics={onNavigateToAnalytics}/>}
            {activeTab === 'students' && <AdminStudentConnector adminId={adminId} schoolId={schoolId} />}
            {activeTab === 'attendance' && <AdminAttendanceManager onConnect={()=>setActiveTab("students")} adminId={adminId} schoolId={schoolId} />}
            {activeTab === 'results' && <AdminResults students={students} isModal={false} />}
            {activeTab === 'assignments' && <AdminAssignmentsManager students={students} />}
            {activeTab === 'communications' && <AdminCommunications />}
            {activeTab==="students" && <details className="mt-4 rounded-xl border bg-white p-4"><summary className="cursor-pointer font-semibold">School records and family invitations</summary><SchoolRecords expanded profile={currentProfile()!}/></details>}
          </div>
        </div>
      </main>

      {/* Global Action Modals */}
      <AnimatePresence>
        {activeModal === 'upload' && (
          <ModalWrapper title="Bulk Upload Results" onClose={() => setActiveModal('none')}>
            <AdminResults students={students} isModal={true} />
          </ModalWrapper>
        )}
        {activeModal === 'broadcast' && (
          <ModalWrapper title="Send a notice" onClose={() => setActiveModal('none')}>
            <AdminCommunications isModal={true} />
          </ModalWrapper>
        )}
        {activeModal === 'discipline' && (
          <ModalWrapper title="File Discipline Report" onClose={() => setActiveModal('none')}>
            <DisciplineReportForm students={students} onClose={() => setActiveModal('none')} />
          </ModalWrapper>
        )}
        {activeModal === 'smart-plan' && (
          <ModalWrapper title="Generate Smart Study Plan" onClose={() => setActiveModal('none')}>
            <GenerateSmartPlan students={students} onClose={() => setActiveModal('none')} />
          </ModalWrapper>
        )}
      </AnimatePresence>
    </div>
  );
}

function ModalWrapper({ title, onClose, children }: { title: string, onClose: () => void, children: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/60 z-[60] flex items-center justify-center p-4 overflow-y-auto"
    >
      <motion.div 
        initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: 20 }}
        role="dialog" aria-modal="true" aria-label={title} className="k-dialog bg-white rounded-3xl w-full max-w-4xl shadow-2xl relative max-h-[90dvh] overflow-auto"
      >
        <button aria-label="Close dialog" onClick={onClose} className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition z-10"><X className="w-5 h-5"/></button>
        <div className="p-2 pt-14">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function DisciplineReportForm({ students, onClose }: { students: any[], onClose: () => void }) {
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [incidentType, setIncidentType] = useState('Behavioral');
  const [desc, setDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if(!desc) {
      toast.error('Description is required'); return;
    }
    setIsSubmitting(true);
    try {
      await publishSchoolRecord(studentId,"Discipline",incidentType,desc);
      toast.success('Discipline report securely filed to Parent & Child ERP.');
      onClose();
    } catch(e) { toast.error('Failed to file report'); }
    finally { setIsSubmitting(false); }
  };

  return (
    <div className="p-6">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2"><ShieldAlert className="text-rose-500"/> File Discipline Report</h3>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-bold text-slate-700 block mb-1">Student</label>
          <select value={studentId} onChange={e => setStudentId(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-rose-500 outline-none">
            {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.id})</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-bold text-slate-700 block mb-1">Incident Type</label>
          <select value={incidentType} onChange={e => setIncidentType(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-rose-500 outline-none">
            <option>Behavioral</option><option>Academic Integrity</option><option>Attendance</option><option>Other</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-bold text-slate-700 block mb-1">Description</label>
          <textarea rows={4} value={desc} onChange={e => setDesc(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-rose-500 outline-none resize-none" placeholder="Provide details of the incident..."></textarea>
        </div>
        <button onClick={handleSubmit} disabled={isSubmitting} className="w-full bg-rose-600 text-white font-bold py-3 rounded-xl hover:bg-rose-700 transition">
          {isSubmitting ? 'Filing Report...' : 'File Official Report'}
        </button>
      </div>
    </div>
  );
}

function GenerateSmartPlan({ students, onClose }: { students: any[], onClose: () => void }) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);

  const handleGenerate = async () => {
    if(!selectedIds.size)return toast.error("Choose a student.");
    setIsGenerating(true);
    try{
      const plans=await Promise.all(linkedStudents().filter(r=>selectedIds.has(r.room)).map(async r=>{
        const records=currentRecords(await readSchoolUpdates(r,0));
        const results=publishedMarks(records);
        const latest=[...new Map(results.reverse().map(m=>[m.subject,m])).values()].sort((a,b)=>a.score/a.max-b.score/b.max);
        const weak=latest[0],subject=weak?.subject||records.find(x=>x.category==="Subject details")?.title||"a subject you choose";
        const focus=weak?subject+" · "+weak.score+" / "+weak.max:"No marks yet · self-assessment";
        const steps=["Review "+subject+" for 15 minutes. Write down two questions.","Try five "+subject+" questions without notes. Check each answer.","Redo missed questions and explain one solution to someone at home."];
        return {id:r.room,name:r.name,focus,details:steps.map((step,i)=>"Day "+(i+1)+" · "+step).join("\n")};
      }));
      setGeneratedPlan({title:"Three-day revision plan",focus:"Lowest recent percentage per student",plans});
    }catch{toast.error("Could not read results. Retry to generate the plans.")}
    finally{setIsGenerating(false)}
  };

  const handleDispatch = async () => {
    setIsGenerating(true);
    try {
      await publishBatch(generatedPlan.plans.map(p=>({id:p.id,category:"Study plan",title:generatedPlan.title,details:p.details})));
      toast.success("Study plans published");
      onClose();
    } catch(e) { toast.error('Dispatch failed'); }
    finally { setIsGenerating(false); }
  };

  return (
    <div className="p-6 min-h-[400px]">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2"><Search className="text-indigo-500"/> Create a study plan</h3>
      
      {!generatedPlan && !isGenerating && (
        <>
          <p className="text-sm text-slate-500 mb-4">Choose students for a revision plan.</p>
          <div className="max-h-60 overflow-y-auto border border-slate-200 rounded-xl mb-6">
            {students.map(s => (
              <label key={s.id} className="flex items-center gap-3 p-3 hover:bg-slate-50 border-b border-slate-100 last:border-0 cursor-pointer">
                <input type="checkbox" checked={selectedIds.has(s.id)} onChange={(e) => {
                  const newSet = new Set(selectedIds);
                  if (e.target.checked) newSet.add(s.id); else newSet.delete(s.id);
                  setSelectedIds(newSet);
                }} className="rounded text-indigo-600 focus:ring-indigo-500" />
                <span className="font-bold text-slate-800">{s.name} <span className="text-slate-400 text-xs ml-2">({s.class})</span></span>
              </label>
            ))}
          </div>
          <button onClick={handleGenerate} className="kinzo-cta w-full">
            Analyze Data & Generate Plan
          </button>
        </>
      )}

      {isGenerating && !generatedPlan && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
          <h4 className="font-bold text-slate-800 text-lg">Reading published results…</h4>
          <p className="text-sm text-slate-500">Checking the most recent result in each subject.</p>
        </div>
      )}

      {generatedPlan && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <h4 className="font-black text-2xl mb-1">{generatedPlan.title}</h4>
            <p className="text-indigo-100 font-medium flex items-center gap-2 mb-6"><BarChart3 className="w-4 h-4"/> Target: {generatedPlan.focus}</p>
            
            <div className="space-y-3">
              {generatedPlan.plans.map(p=><div key={p.id} className="rounded-2xl bg-white/15 p-4"><strong>{p.name} · {p.focus}</strong><p className="mt-2 whitespace-pre-line">{p.details}</p></div>)}
            </div>
          </div>
          
          <div className="flex gap-4">
            <button onClick={() => setGeneratedPlan(null)} className="flex-1 bg-slate-100 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-200 transition">Regenerate</button>
            <button onClick={handleDispatch} disabled={isGenerating} className="kinzo-cta flex-[2]">
              {isGenerating ? 'Dispatching...' : 'Dispatch to Student ERP Portals'}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Sub-components for each tab
function AdminOverview({userName,onAction,go,analytics}:{userName?:string|null,onAction:(action:"upload"|"broadcast"|"discipline"|"smart-plan")=>void,go:(screen:AdminTab)=>void,analytics?:()=>void}) {
  const roster=linkedStudents();
  const [seeding,seed]=useState(false);
  const demo=roster.filter(r=>r.demoId).length;
  const tasks=JSON.parse(accountStore.getItem("kinzo_assignments")||"[]");
  const samples=tasks.filter((t:any)=>t.id.startsWith("exhibition-task-")).length;
  const schoolTasks=tasks.filter((t:{id:string})=>!t.id.startsWith("exhibition-task-"));
  const [practice,setPractice]=useState(false);
  const showingDemo=practice&&demo>0;
  const students=roster.filter(r=>Boolean(r.demoId)===showingDemo);
  const grouped=new Map<string,number>();
  for(const student of students){
    const label=student.classSection||"Unassigned";
    grouped.set(label,(grouped.get(label)||0)+1);
  }
  const points=Array.from(grouped,([label,value])=>({label,value,detail:label+" · "+value+(value===1?" student":" students")}))
    .sort((a,b)=>b.value-a.value||a.label.localeCompare(b.label));
  if(points.length>7){
    const value=points.splice(6).reduce((sum,p)=>sum+p.value,0);
    points.push({label:"Other",value,detail:"Other classes · "+value});
  }
  const onlyClass=points.length===1?students[0].classSection:null;
  const shown=showingDemo?tasks.filter((t:any)=>t.id.startsWith("exhibition-task-")):schoolTasks;
  return <div className="desk">
    <Welcome name={userName}>
      <button className="desk-primary" onClick={()=>go("attendance")}><Calendar size={18}/><span>Take attendance</span></button>
    </Welcome>
    <div className="desk-board">
      <div className="desk-pair">
        <section className="desk-feature">
          <div className="desk-row"><h2>{points.length>1?"Students by class":onlyClass?"Class "+onlyClass:"Class roster"}</h2>
            {demo>0&&<select aria-label="Overview roster" value={showingDemo?"demo":"school"} onChange={e=>setPractice(e.target.value==="demo")}>
              <option value="school">School</option><option value="demo">Demo</option>
            </select>}
          </div>
          <div className="desk-number">{students.length}<small>{showingDemo?"demo ":""}{students.length===1?"student":"students"}</small></div>
          {points.length>1?<Bars key={String(showingDemo)} label="Class sizes" points={points}/>:
            <div className="desk-roster">
              {students.slice(0,3).map(r=><button key={r.room} onClick={()=>go("students")}>
                <b>{r.name.slice(0,1).toUpperCase()}</b>{r.name}{r.rollNumber&&<small>Roll {r.rollNumber}</small>}
              </button>)}
              {students.length>3&&<Shortcut label="View roster" go={()=>go("students")}/>}
              {!students.length&&<Shortcut label="Connect student" go={()=>go("students")}/>}
            </div>}
        </section>
        <section className="desk-feature">
          <div className="desk-row"><h2>{showingDemo?"Demo assignments":"Assignments"}</h2>
            <Shortcut label="Manage" go={()=>go("assignments")}/>
          </div>
          <SchoolPanel title={shown.length?shown[0].title:"No assignments yet"} subtitle={shown.length?"Most recent":"Schoolwork"}>
            {shown.length?<p>{shown[0].subject} · Due {shown[0].due}</p>:<button onClick={()=>go("assignments")}><Plus size={17}/>Create assignment</button>}
          </SchoolPanel>
        </section>
      </div>
      <Actions title="Classroom">
        <DeskAction icon={Users} label="View students" go={()=>go("students")}/>
        <DeskAction icon={BookOpenCheck} label="Enter marks" go={()=>go("results")}/>
        <DeskAction icon={Megaphone} label="Send a notice" go={()=>onAction("broadcast")}/>
        <DeskAction icon={ChartNoAxesColumn} label="View performance" go={()=>analytics?.()}/>
      </Actions>
      <Actions title="Teacher tools">
        <DeskAction icon={GraduationCap} label="Revision plans" go={()=>onAction("smart-plan")}/>
        <DeskAction icon={Upload} label="Import marks" go={()=>onAction("upload")}/>
        <DeskAction icon={ShieldAlert} label="Discipline reports" go={()=>onAction("discipline")}/>
        <DeskAction icon={MessageSquare} label="School messages" go={()=>go("messages")}/>
      </Actions>
    </div>

    <div className="k-practice">
      {demo>0&&<p>Practice roster · {demo} students and {samples} assignments. Excluded from school totals.</p>}
      {!accountStore.getItem("demo-roster-ready")&&<details className="rounded-2xl bg-sky-50 p-4">
        <summary className="cursor-pointer font-bold text-sky-900">Exhibition practice data</summary>
        <p className="my-3">Add 24 fictional students and 18 sample assignments to this account. Demo records are labeled and excluded from school broadcasts.</p>
        <button className="kinzo-cta" disabled={seeding} onClick={async()=>{
          seed(true);
          try{const {seedDemoRoster}=await import("../data/seedDemoRoster");await seedDemoRoster();await write("demo-roster-ready","1");toast.success("Practice roster added")}
          catch{toast.error("Import interrupted. Retry to resume.")}
          finally{seed(false)}
        }}>{seeding?"Adding practice data…":"Add practice roster"}</button>
      </details>}
    </div>
  </div>;
}

function AdminResults({ students, isModal }: { students: any[], isModal?: boolean }) {
  const [isUploading, setIsUploading] = useState(false);
  const [entryMode, setEntryMode] = useState<'upload' | 'manual'>(isModal?'upload':'manual');
  
  // Advanced Manual Entry State
  const [examType, setExamType] = useState('unit-test-1');
  const [subject, setSubject] = useState('Mathematics');
  const [marks, setMarks] = useState<Record<string, string>>({});
  
  const [saving,setSaving]=useState(false);
  const [query,search]=useState("");
  const shown=students.filter(s=>[s.name,s.class,s.roll,s.id].join(" ").toLowerCase().includes(query.toLowerCase().trim()));
  const [maximum,setMaximum]=useState("100");
  const [date,setDate]=useState(localDate());
  const [preview,setPreview]=useState<{id:string,subject:string,score:number,maxScore:number}[]>([]);
  const handleManualSave = async () => {
    const entered=Object.entries(marks).filter(([,value])=>value.trim());
    if(!entered.length)return toast.error("Enter at least one score.");
    if(!date||date>localDate()||!Number.isFinite(+maximum)||+maximum<=0)return toast.error("Choose a valid date and positive maximum.");
    if(entered.some(([,v])=>!Number.isFinite(Number(v))||+v<0||+v>+maximum))
      return toast.error("Scores must be between 0 and the maximum.");
    setSaving(true);
    try {
      await publishBatch(entered.map(([id,v])=>({id,category:"Marks",title:subject,
        details:Number(v)+" / "+maximum+" · "+examType,
        extra:{date,score:Number(v),maxScore:+maximum,assessmentType:examType}})));
      setMarks({});
      toast.success("Published "+entered.length+(entered.length===1?" result":" results") );
    } catch {toast.error("Could not publish. Your scores are still here.")}
    finally {setSaving(false)}
  };

  const handleUpload = () => {
    if(isUploading||saving)return;
    // Create a hidden file input to trigger OS dialog
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.onchange = async (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      
      setIsUploading(true);
      
      try {
        if(file.size>500000)throw Error("Choose a CSV below 500 KB.");
        const rows=parseMarks(await file.text(),new Set(students.map(s=>s.id)));
        setPreview(rows);
      } catch(e){toast.error(e instanceof Error?e.message:"Import failed")} finally{setIsUploading(false)}
    };
    input.click();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
      <div className="k-grade-head flex justify-between items-start mb-6">
        <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
          <button 
            onClick={() => setEntryMode('upload')}
            className={`px-4 py-2 rounded-md text-sm font-bold shadow-sm transition-colors ${entryMode === 'upload' ? 'bg-white text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >Bulk CSV Upload</button>
          <button 
            onClick={() => setEntryMode('manual')}
            className={`px-4 py-2 rounded-md text-sm font-bold shadow-sm transition-colors ${entryMode === 'manual' ? 'bg-white text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >Manual Entry</button>
        </div>
      </div>

      <MarkHistory/>
      {entryMode==="upload"&&preview.length ? <div>
        <h4 className="font-bold">Review {preview.length} results · {examType}</h4>
        <p className="my-2 text-sm">These results will be dated today. Matching tests for today will be corrected.</p>
        <div className="max-h-72 overflow-auto">{preview.map(r=><p key={r.id+r.subject} className="border-b py-3">{students.find(s=>s.id===r.id)?.name} · {r.subject} · {r.score} / {r.maxScore}</p>)}</div>
        <button disabled={isUploading} className="mr-4 p-3" onClick={()=>setPreview([])}>Discard</button>
        <button disabled={isUploading} className="kinzo-cta" onClick={async()=>{
          setIsUploading(true);
          try{
            await publishBatch(preview.map(({id,subject,score,maxScore})=>({id,category:"Marks",title:subject,
              details:score+" / "+maxScore+" · "+examType,extra:{score,maxScore,assessmentType:examType}})));
            toast.success("Published "+preview.length+(preview.length===1?" result":" results"));setPreview([]);
          }catch{toast.error("Could not confirm publication. Check results before retrying.")}
          finally{setIsUploading(false)}
        }}>{isUploading?"Publishing…":"Publish results"}</button>
      </div>:entryMode === 'upload' ? (
        <div 
          role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();handleUpload()}}} onClick={handleUpload}
          className={`border-2 border-dashed ${isUploading ? 'border-indigo-400 bg-indigo-50/50' : 'border-slate-200 bg-slate-50'} rounded-2xl p-12 flex flex-col items-center justify-center text-center hover:bg-slate-100 transition-colors cursor-pointer group`}
        >
          {isUploading ? (
            <>
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-16 h-16 rounded-full flex items-center justify-center shadow-sm border border-indigo-200 mb-4 bg-white text-indigo-500">
                <Upload className="w-8 h-8 opacity-50" />
              </motion.div>
              <h4 className="font-bold text-indigo-800">Processing File...</h4>
              <p className="text-sm text-indigo-600 mt-1">Checking rows before review</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-200 mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-indigo-500" />
              </div>
              <h4 className="font-bold text-slate-800">Choose a CSV file</h4>
              <p className="text-sm text-slate-500 mt-1 max-w-sm">StudentID, Subject, Marks, Total, Grade (optional). Up to 500 rows. Importing for {examType}.</p>
              <button className="mt-6 border border-slate-300 bg-white text-slate-700 font-bold px-6 py-2 rounded-xl shadow-sm hover:border-slate-400 pointer-events-none">
                Browse Files
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-6">


          <div className="k-grade-fields grid grid-cols-2 xl:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-bold text-slate-700 block mb-1.5">Exam Category</label>
              <select 
                aria-label="Exam category" disabled={saving||Object.values(marks).some(Boolean)} value={examType}
                onChange={e => setExamType(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="unit-test-1">Unit Test 1</option>
                <option value="unit-test-2">Unit Test 2</option>
                <option value="term-1">Mid-Term (Term 1)</option>
                <option value="term-2">Term 2</option>
                <option value="final">Final Exams</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-bold text-slate-700 block mb-1.5">Subject</label>
              <select 
                aria-label="Subject" disabled={saving||Object.values(marks).some(Boolean)} value={subject}
                onChange={e => setSubject(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="Social Science">Social Science</option>
                <option value="Computer Science">Computer Science</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-bold text-slate-700 block mb-1.5">Assessment date</label>
              <input aria-label="Assessment date" type="date" className="w-full rounded-xl border p-3" max={localDate()} value={date} disabled={saving} onChange={e=>setDate(e.target.value)}/>
            </div>
            <div>
              <label className="text-sm font-bold text-slate-700 block mb-1.5">Max Score</label>
              <input type="number" aria-label="Maximum score" min="1" value={maximum} onChange={e=>setMaximum(e.target.value)} disabled={saving} className="w-full border border-slate-200 bg-slate-50 rounded-xl p-3 text-sm font-medium text-slate-500 outline-none" />
            </div>
          </div>

          <input type="search" value={query} onChange={e=>search(e.target.value)} className="k-search" aria-label="Find a student to grade" placeholder="Search by name, class, roll or ID"/>
          {!shown.length&&<p role="status">{students.length?"No students match your search.":"Connect a student in Student Database to enter marks."}</p>}
          <div className="border border-slate-200 rounded-xl overflow-x-auto">
            <table className="k-mark-table w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold text-xs">
                <tr>
                  <th className="px-6 py-4">Student Name</th>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Score / {maximum}</th>
                  <th className="px-6 py-4">Grade Preview</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {shown.map((s, i) => {
                  const val = 100*Number(marks[s.id]||0)/Number(maximum);
                  let grade = '-';
                  if (marks[s.id]) {
                    if (val >= 90) grade = 'A+';
                    else if (val >= 80) grade = 'A';
                    else if (val >= 70) grade = 'B';
                    else if (val >= 60) grade = 'C';
                    else if (val >= 50) grade = 'D';
                    else grade = 'F';
                  }

                  return (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-bold text-slate-800">{s.name}<small className="block text-sm font-medium text-slate-600">{[s.class,s.roll&&"Roll "+s.roll].filter(Boolean).join(" · ")}</small></td>
                      <td className="px-6 py-4 text-slate-500"><code>{s.id}</code></td>
                      <td className="px-6 py-4">
                        <input 
                          type="number" 
                          min="0" max={maximum} step="any" disabled={saving} aria-label={s.name+" score"}
                          value={marks[s.id] || ''}
                          onChange={e => setMarks(prev => ({ ...prev, [s.id]: e.target.value }))}
                          placeholder="e.g. 85"
                          className="border border-slate-200 rounded-lg px-3 py-1.5 w-24 text-center focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded font-bold text-xs ${
                          grade === 'A+' || grade === 'A' ? 'bg-emerald-100 text-emerald-700' :
                          grade === 'B' || grade === 'C' ? 'bg-blue-100 text-blue-700' :
                          grade === 'F' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-500'
                        }`}>{grade}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          
          <p className="text-sm text-slate-600">A new score replaces the previous one for the same subject, test and date.</p><div className="flex justify-end pt-4">
            <button 
              disabled={saving} onClick={handleManualSave}
              className="kinzo-cta"
            >
              Submit Results to ERP
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminCommunications({ isModal }: { isModal?: boolean }) {
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  
  const roster=linkedStudents();
  const [recentBroadcasts,setRecentBroadcasts]=useState<{title:string,time:string,target:string}[]>([]);
  const handleSend = async () => {
    if (!subject.trim() || !message.trim()) {
      toast.error('Subject and message cannot be empty');
      return;
    }
    
    setIsSending(true);
    try {
      const rooms=roster.filter(r=>recipient==="all"?!r.demoId:r.room===recipient);
      if(!rooms.length)throw Error("Select a student or link a family first.");
      const target=recipient==="all"?"All non-demo records ("+rooms.length+")":rooms[0].name;
      await publishBatch(rooms.map(r=>({id:r.room,category:"Notice",title:subject,details:message})));
      setRecentBroadcasts(prev => [{ title: subject, time: new Date().toLocaleTimeString(), target }, ...prev]);
      toast.success('Notice published to linked dashboards.');
      setSubject('');
      setMessage('');
    } catch (e) {
      toast.error(e instanceof Error?e.message:'Failed to broadcast');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className={"grid gap-6 "+(recentBroadcasts.length?"lg:grid-cols-2":"max-w-2xl mx-auto")}>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-bold text-slate-700 block mb-1.5">Students and linked parents</label>
            <select 
              aria-label="Announcement audience" disabled={isSending} value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="">Choose who receives this notice</option>
              <option value="all">All non-demo records ({roster.filter(r=>!r.demoId).length})</option>
              {roster.map(r=><option key={r.room} value={r.room}>{r.name}{r.demoId?" · Demo":""} {r.classSection} {r.rollNumber}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-bold text-slate-700 block mb-1.5">Subject</label>
            <input 
              type="text" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Science Fair Tomorrow" 
              className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none" 
            />
          </div>
          <div>
            <label className="text-sm font-bold text-slate-700 block mb-1.5">Message</label>
            <textarea 
              rows={4} 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your announcement..." 
              className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            ></textarea>
          </div>
          <button 
            onClick={handleSend} aria-label="Send announcement"
            disabled={isSending||!recipient}
            className="kinzo-cta w-full"
          >
            {isSending ? 'Sending...' : 'Send announcement'}
          </button>
        </div>
      </div>
      
      {recentBroadcasts.length>0&&<div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Sent this session</h3>
        <div className="space-y-4">
          {recentBroadcasts.map((msg, i) => (
            <div key={i} className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-slate-800 text-sm">{msg.title}</h4>
                <span className="text-[10px] font-bold text-slate-400 uppercase">{msg.time}</span>
              </div>
              <span className="inline-block px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-[10px] font-bold">
                Target: {msg.target}
              </span>
            </div>
          ))}
        </div>
      </div>}
    </div>
  );
}
