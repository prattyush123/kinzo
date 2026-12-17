import {linkedStudents,publishSchoolRecord,publishBatch} from "./SchoolRecords";
import {downloadWork,fetchWork} from "../../auth/coursework";
import { accountStore,write,api } from "../../auth/account";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, List, FileText, CheckCircle2, Clock, Search, 
  X, Send, Download, BookOpen, Calendar, CheckSquare, FileDigit
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export interface AssignmentSubmission {
  studentId: string;
  studentName: string;
  submittedAt: string;
  textSubmission?: string;
  fileName?: string;
  mark?: string;
  feedback?: string;
}

export interface AssignmentData {
  id: string;
  title: string;
  subject: string;
  due: string;
  description: string;
  totalMarks: string;
  color: string;
  createdAt: string;
  submissions: AssignmentSubmission[];
  recipients?:string[];
}

export function AdminAssignmentsManager({ students }: { students: any[] }) {
  const [activeView, setActiveView] = useState<'create' | 'manage'>('manage');
  const [assignments, setAssignments] = useState<AssignmentData[]>([]);
  const [selectedAssignment, setSelectedAssignment] = useState<AssignmentData | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Mathematics');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('23:59');
  const [totalMarks, setTotalMarks] = useState('100');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('blue');

  const [saving,setSaving]=useState(false);
  const [syncError,setSyncError]=useState(false);
  const [counts,setCounts]=useState<Record<string,number>>({});
  useEffect(()=>{
    if(activeView!=="manage"||selectedAssignment)return;
    let live=true,timer:number;
    async function load(){
      try{
        const next=await api("school/task-counts",{});
        if(live){setCounts(next);setSyncError(false)}
      }catch{if(live)setSyncError(true)}
      finally{if(live)timer=window.setTimeout(load,2500)}
    }
    load();
    return ()=>{live=false;clearTimeout(timer)};
  },[activeView,selectedAssignment?.id]);
  const audience=students.filter(s=>!selectedAssignment?.recipients||selectedAssignment.recipients.includes(s.id));
  useEffect(()=>{setAssignments(JSON.parse(accountStore.getItem("kinzo_assignments")||"[]"))},[]);
  useEffect(()=>{
    if(!selectedAssignment?.recipients)return;
    const task=selectedAssignment.id;
    let live=true,after=0,timer:number;
    async function update(){
      try{
        const incoming=await fetchWork(task,after);
        if(!live)return;
        setSyncError(false);
        if(incoming.length){
          after=Math.max(...incoming.map(r=>r.timestamp));
          const merge=(a:AssignmentData)=>a.id!==task?a:{...a,submissions:[...a.submissions,...incoming.filter(r=>!a.submissions.some(s=>s.studentId===r.studentId))]};
          setSelectedAssignment(a=>a?merge(a):a);
          setAssignments(list=>list.map(merge));
        }
      }catch{if(live)setSyncError(true)}
      finally{if(live)timer=window.setTimeout(update,1800)}
    }
    update();
    return ()=>{live=false;clearTimeout(timer)};
  },[selectedAssignment?.id]);

  const handleCreateAssignment = async () => {
    if (!title.trim()||!dueDate||!dueTime||!description.trim()||!Number.isFinite(+totalMarks)||+totalMarks<=0)
      return toast.error("Enter a title, instructions, deadline and positive total.");
    if(new Date(dueDate+"T"+dueTime).getTime()<=Date.now())return toast.error("Choose a future deadline.");
    const rooms=linkedStudents().filter(r=>!r.demoId);
    if(!rooms.length)return toast.error("Link a student before publishing.");
    const newAssignment: AssignmentData = {
      id:crypto.randomUUID(),recipients:rooms.map(r=>r.room),
      title,
      subject,
      due: `${dueDate}, ${dueTime}`,
      description,
      totalMarks,
      color,
      createdAt: new Date().toISOString(),
      submissions: []
    };

    setSaving(true);
    try{
      const task=newAssignment.id;
      await publishBatch(rooms.map(r=>({id:r.room,task,category:"Assignment",title,
        details:subject+" · "+description+" · Due "+newAssignment.due,
        extra:{taskId:task,subject,description,due:newAssignment.due,totalMarks,color}})));
      const updated=[newAssignment,...assignments];
      setAssignments(updated);
      await write("kinzo_assignments",JSON.stringify(updated));
      toast.success("Published to "+rooms.length+" student records.");
    }catch(e){toast.error(e instanceof Error?e.message:"Could not save assignment");return}
    finally{setSaving(false)}
    // Reset form
    setTitle('');
    setDescription('');
    setDueDate('');
    setActiveView('manage');
  };

  const handleMarkSubmission = async (assignmentId: string, studentId: string, mark: string, feedback: string) => {
    const task=selectedAssignment;
    if(!task||!mark.trim()||!Number.isFinite(+mark)||+mark<0||+mark>+task.totalMarks)return toast.error("Enter a score within the assignment total.");
    if(task.recipients){
      try{
        await publishSchoolRecord(studentId,"Marks",task.subject,mark+" / "+task.totalMarks+" · "+task.title+" "+feedback,
          {score:+mark,maxScore:+task.totalMarks,assessmentType:task.title,taskId:task.id,feedback});
      }catch{return toast.error("Grade not published. Please retry.")}
    }
    const updated = assignments.map(a => {
      if (a.id === assignmentId) {
        return {
          ...a,
          submissions: a.submissions.map(s => {
            if (s.studentId === studentId) {
              return { ...s, mark, feedback };
            }
            return s;
          })
        };
      }
      return a;
    });

    setAssignments(updated);
    accountStore.setItem('kinzo_assignments', JSON.stringify(updated));
    if (selectedAssignment?.id === assignmentId) {
      setSelectedAssignment(updated.find(a => a.id === assignmentId) || null);
    }
    toast.success(task.recipients?'Grade published':'Practice grade saved locally');
  };

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500',
    indigo: 'bg-indigo-500',
    emerald: 'bg-emerald-500',
    orange: 'bg-orange-500',
    rose: 'bg-rose-500'
  };

  const bgMap: Record<string, string> = {
    blue: 'bg-blue-100',
    indigo: 'bg-indigo-100',
    emerald: 'bg-emerald-100',
    orange: 'bg-orange-100',
    rose: 'bg-rose-100'
  };

  const textMap: Record<string, string> = {
    blue: 'text-blue-700',
    indigo: 'text-indigo-700',
    emerald: 'text-emerald-700',
    orange: 'text-orange-700',
    rose: 'text-rose-700'
  };

  return (
    <div className="k-work bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="k-work-head p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Assignments Hub</h2>
            <p className="text-sm text-slate-500 font-medium">Create, track, and grade student work</p>
          </div>
        </div>
        
        <div className="k-work-switch flex bg-white rounded-full p-1 shadow-sm border border-slate-200">
          <button
            onClick={() => setActiveView('manage')}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${activeView === 'manage' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <List className="w-4 h-4 inline-block mr-2" />
            Manage
          </button>
          <button
            onClick={() => {
              setActiveView('create');
              setSelectedAssignment(null);
            }}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${activeView === 'create' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <Plus className="w-4 h-4 inline-block mr-2" />
            Create New
          </button>
        </div>
      </div>

      <div className="p-6 lg:p-8">
        <AnimatePresence mode="wait">
          {activeView === 'create' ? (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-500" /> Assignment Details
                </h3>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Assignment Title</label>
                      <Input aria-label="Assignment title" maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Newton's Laws Essay" className="rounded-xl bg-slate-50 border-slate-200 focus:bg-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Subject</label>
                      <Select value={subject} onValueChange={setSubject}>
                        <SelectTrigger aria-label="Subject" className="rounded-xl bg-slate-50 border-slate-200 focus:bg-white">
                          <SelectValue placeholder="Select Subject" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Mathematics">Mathematics</SelectItem>
                          <SelectItem value="Physics">Physics</SelectItem>
                          <SelectItem value="Chemistry">Chemistry</SelectItem>
                          <SelectItem value="Biology">Biology</SelectItem>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="History">History</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Due Date</label>
                      <Input aria-label="Due date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="rounded-xl bg-slate-50 border-slate-200 focus:bg-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Due Time</label>
                      <Input aria-label="Due time" type="time" value={dueTime} onChange={(e) => setDueTime(e.target.value)} className="rounded-xl bg-slate-50 border-slate-200 focus:bg-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Total Marks</label>
                      <Input aria-label="Total marks" type="number" value={totalMarks} onChange={(e) => setTotalMarks(e.target.value)} placeholder="100" className="rounded-xl bg-slate-50 border-slate-200 focus:bg-white" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Theme Color</label>
                    <div className="flex gap-3">
                      {['blue', 'indigo', 'emerald', 'orange', 'rose'].map(c => (
                        <button
                          key={c}
                          onClick={() => setColor(c)}
                          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                            color === c ? 'border-slate-800 scale-110 shadow-md' : 'border-transparent hover:scale-105'
                          } ${colorMap[c] || 'bg-indigo-500'}`}
                        >
                          {color === c && <CheckCircle2 className="w-5 h-5 text-white drop-shadow-sm" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Detailed Description & Instructions</label>
                    <Textarea 
                      maxLength={2000} value={description}
                      onChange={(e) => setDescription(e.target.value)} 
                      rows={5} 
                      placeholder="Enter detailed assignment instructions..." 
                      className="rounded-xl bg-slate-50 border-slate-200 focus:bg-white resize-none" 
                    />
                  </div>

                  <div className="pt-4 flex justify-end gap-3">
                    <Button variant="outline" className="rounded-xl px-6" onClick={() => setActiveView('manage')}>Cancel</Button>
                    <p className="text-sm text-slate-600">All non-demo student records</p><Button className="rounded-xl px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold gap-2" disabled={saving} onClick={handleCreateAssignment}>
                      <Send className="w-4 h-4" /> Send to Student ERP
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : selectedAssignment ? (
            <motion.div
              key="grading"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <button onClick={() => setSelectedAssignment(null)} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition">
                  <X className="w-5 h-5" />
                </button>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">{selectedAssignment.title}</h3>
                  <div className="flex gap-4 text-sm font-medium text-slate-500 mt-1">
                    <span className="flex items-center gap-1"><BookOpen className="w-4 h-4"/> {selectedAssignment.subject}</span>
                    <span className="flex items-center gap-1 text-amber-600"><Clock className="w-4 h-4"/> Due: {selectedAssignment.due}</span>
                    <span className="flex items-center gap-1"><CheckSquare className="w-4 h-4"/> {selectedAssignment.totalMarks} Marks</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Stats & Overview */}
                <div className="space-y-6">
                  <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                    <h4 className="font-bold text-slate-700 mb-4 text-sm uppercase tracking-wider">Class Progress</h4>
                    <div className="flex flex-col gap-4">
                      <div className="bg-white p-4 rounded-2xl flex items-center justify-between border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center"><CheckCircle2 className="w-5 h-5"/></div>
                          <span className="font-bold text-slate-700">Submitted</span>
                        </div>
                        <span className="text-xl font-black text-emerald-600">{selectedAssignment.submissions.length}</span>
                      </div>
                      <div className="bg-white p-4 rounded-2xl flex items-center justify-between border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center"><Clock className="w-5 h-5"/></div>
                          <span className="font-bold text-slate-700">Pending</span>
                        </div>
                        <span className="text-xl font-black text-amber-600">{Math.max(0, audience.length - selectedAssignment.submissions.length)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50/50 rounded-3xl p-6 border border-blue-100">
                    <h4 className="font-bold text-slate-700 mb-2 text-sm">Instructions</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{selectedAssignment.description}</p>
                  </div>
                </div>

                {/* Submissions List */}
                <div className="lg:col-span-2 space-y-4">
                  <h4 className="font-bold text-slate-800 text-lg flex items-center justify-between">
                    Student Submissions
                    <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">{audience.length} Total</span>
                  </h4>
                  
                  <div className="space-y-4">
                    {syncError&&<p role="alert">Could not refresh submissions. Retrying…</p>}{audience.map((student) => {
                      const submission = selectedAssignment.submissions.find(s => s.studentId === student.id);
                      return (
                        <div key={student.id} className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all">
                          <div className="flex flex-col sm:flex-row gap-6">
                            {/* Student Info */}
                            <div className="w-full sm:w-1/3 flex flex-col justify-between">
                              <div>
                                <div className="flex items-center gap-3 mb-1">
                                  <div className="w-10 h-10 bg-indigo-50 text-indigo-700 font-bold rounded-full flex items-center justify-center">
                                    {student.name.charAt(0)}
                                  </div>
                                  <div>
                                    <p className="font-bold text-slate-800">{student.name}</p>
                                    <p className="text-xs font-medium text-slate-500">{student.id}</p>
                                  </div>
                                </div>
                                <div className="mt-4">
                                  {submission ? (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-100 text-emerald-700">
                                      <CheckCircle2 className="w-3 h-3" /> Submitted {submission.submittedAt}
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-amber-100 text-amber-700">
                                      <Clock className="w-3 h-3" /> Pending
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Submission Content & Grading */}
                            <div className="w-full sm:w-2/3 border-t sm:border-t-0 sm:border-l border-slate-100 pt-4 sm:pt-0 sm:pl-6">
                              {submission ? (
                                <div className="space-y-4">
                                  {submission.textSubmission && (
                                    <div className="bg-slate-50 p-4 rounded-2xl text-sm text-slate-700 border border-slate-100 max-h-32 overflow-y-auto">
                                      {submission.textSubmission}
                                    </div>
                                  )}
                                  {submission.fileName && (
                                    <div className="flex items-center gap-3 bg-indigo-50 p-3 rounded-xl border border-indigo-100 text-indigo-700 text-sm font-medium">
                                      <FileDigit className="w-5 h-5" />
                                      {submission.fileName}
                                      <button aria-label="Download submission" onClick={()=>downloadWork(selectedAssignment.id,student.id,submission.fileName!).catch(()=>toast.error("Download unavailable"))} className="ml-auto p-1.5 hover:bg-indigo-200 rounded-full transition"><Download className="w-4 h-4"/></button>
                                    </div>
                                  )}
                                  
                                  {/* Grading Form */}
                                  <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100">
                                    <form 
                                      onSubmit={(e) => {
                                        e.preventDefault();
                                        const fd = new FormData(e.currentTarget);
                                        handleMarkSubmission(selectedAssignment.id, student.id, fd.get('mark') as string, fd.get('feedback') as string);
                                      }}
                                    >
                                      <div className="flex gap-4 mb-3">
                                        <div className="flex-1">
                                          <label className="text-xs font-bold text-slate-700 block mb-1">Marks (out of {selectedAssignment.totalMarks})</label>
                                          <Input aria-label="Total marks" type="number" min="0" max={selectedAssignment.totalMarks} step="any" name="mark" defaultValue={submission.mark} placeholder={`e.g. ${selectedAssignment.totalMarks}`} className="bg-white rounded-xl h-9 text-sm" required />
                                        </div>
                                        <div className="flex-[2]">
                                          <label className="text-xs font-bold text-slate-700 block mb-1">Feedback (Optional)</label>
                                          <Input maxLength={1000} name="feedback" defaultValue={submission.feedback} placeholder="Great work!" className="bg-white rounded-xl h-9 text-sm" />
                                        </div>
                                      </div>
                                      <Button type="submit" size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700 rounded-xl font-bold">
                                        <Send className="w-3.5 h-3.5 mr-2" />
                                        {submission.mark ? 'Update Mark' : 'Send Mark to ERP'}
                                      </Button>
                                    </form>
                                  </div>
                                </div>
                              ) : (
                                <div className="h-full flex flex-col items-center justify-center py-6 text-slate-400">
                                  <Clock className="w-8 h-8 mb-2 opacity-50" />
                                  <p className="text-sm font-medium">Waiting for student to submit</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            >
              {assignments.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-100 border-dashed">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-indigo-500" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">No Assignments Created</h3>
                  <p className="text-slate-500 mb-6">Start by creating an assignment and sending it to your students.</p>
                  <Button onClick={() => setActiveView('create')} className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold px-6">
                    Create Assignment
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {assignments.map(assignment => {
                    const submittedCount = counts[assignment.id]??assignment.submissions.length;
                    const completionRate = Math.round((submittedCount / Math.max(1, assignment.recipients?.length??students.length)) * 100);
                    
                    return (
                      <div 
                        key={assignment.id}
                        role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelectedAssignment(assignment)}}} onClick={() => setSelectedAssignment(assignment)}
                        className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all cursor-pointer group relative overflow-hidden"
                      >
                        <div className={`absolute top-0 left-0 w-full h-1.5 ${colorMap[assignment.color] || 'bg-indigo-500'}`} />
                        <div className="flex justify-between items-start mb-4">
                          <span className={`px-2.5 py-1 ${bgMap[assignment.color] || 'bg-indigo-100'} ${textMap[assignment.color] || 'text-indigo-700'} rounded-lg text-[10px] font-bold uppercase tracking-wider`}>
                            {assignment.subject}
                          </span>
                          <span className="text-xs font-bold text-slate-400">{new Date(assignment.createdAt).toLocaleDateString()}</span>
                        </div>
                        <h4 className="font-bold text-slate-800 text-lg mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">{assignment.title}{assignment.id.startsWith("exhibition-task-")?" · Demo":""}</h4>
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6">
                          <Clock className="w-3.5 h-3.5" /> Due: {assignment.due}
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between items-end text-sm">
                            <span className="font-medium text-slate-600">Completion</span>
                            <span className="font-black text-slate-800">{submittedCount}/{assignment.recipients?.length??students.length}</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${colorMap[assignment.color] || 'bg-indigo-500'} rounded-full transition-all duration-500`} 
                              style={{ width: `${completionRate}%` }} 
                            />
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
