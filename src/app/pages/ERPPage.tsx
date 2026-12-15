import {localDate,monthSummary} from "../data/academic.mjs";
import {currentProfile} from "../../auth/account";
import {usePublishedMarks} from "../components/usePublishedMarks";
import { motion, AnimatePresence } from "motion/react";
import {
  CalendarDays,
  FileText,
  MessageSquare,
  Trophy,
  BellRing,
  Award,
  BookOpen,
  GraduationCap,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  TrendingUp,
  ClipboardList,
  Upload
} from "lucide-react";
import { useState } from "react";
import { BottomNavbar } from "../components/BottomNavbar";
import { Progress } from "../components/ui/progress";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useERP } from "../contexts/ERPContext";

interface ERPPageProps {
  onTabChange: (tab: string) => void;
  onNavigateToAttendance: () => void;
  onNavigateToAcademics: () => void;
  onNavigateToActivities: () => void;
  onNavigateToChat: (teacher: any) => void;
  onNavigateToAssignments?: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.035 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function ERPPage({ onTabChange, onNavigateToAttendance, onNavigateToAcademics, onNavigateToActivities, onNavigateToChat, onNavigateToAssignments }: ERPPageProps) {

  const [hoveredAnnouncement, setHoveredAnnouncement] = useState<number | null>(null);
  
  const {rows,marks,loading:marksLoading,error:marksError}=usePublishedMarks();
  const now=new Date();
  const attendanceData=monthSummary(rows,localDate(now).slice(0,7));
  const subjects=new Set<string>();
  const profileName=currentProfile()?.name || "Student";
  const unitTests=marks.filter(m=>!subjects.has(m.subject)&&subjects.add(m.subject)).map((m,i)=>({
    subject:m.subject,score:m.score,outOf:m.max,color:["from-[#4CA1D9] to-[#3A86FF]","from-[#88BCA1] to-[#6D9B81]","from-[#FFD166] to-[#FF9F1C]"][i%3]
  }));

  const coScholastic=rows.filter(r=>r.category==="Activity").slice(0,3).map(r=>({icon:"🏆",activity:r.title,award:r.details}));
  const announcements=rows.filter(r=>r.category==="Notice");
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 relative overflow-hidden">
      {/* Dynamic Animated Background Mesh */}
      <div className="absolute top-0 left-[-10%] w-[60vw] h-[60vw] bg-gradient-to-br from-[#4CA1D9]/20 to-transparent rounded-full blur-3xl opacity-60 mix-blend-multiply animate-blob" />
      <div className="absolute top-[30%] right-[-10%] w-[50vw] h-[50vw] bg-gradient-to-bl from-[#88BCA1]/20 to-transparent rounded-full blur-3xl opacity-60 mix-blend-multiply animate-blob animation-delay-2000" />
      <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] bg-gradient-to-tr from-[#FFD166]/10 to-transparent rounded-full blur-3xl opacity-60 mix-blend-multiply animate-blob animation-delay-4000" />

      <div className="max-w-lg mx-auto relative z-10">
        {/* Interactive Student Profile Header */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative overflow-hidden bg-white/60 backdrop-blur-xl border-b border-white/40 p-8 pb-10 rounded-b-[40px] shadow-lg mb-6 group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4CA1D9]/10 via-[#88BCA1]/5 to-transparent opacity-50" />
          
          <div className="relative z-10 flex items-center gap-6">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="relative cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#4CA1D9] to-[#88BCA1] rounded-[32px] blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="w-24 h-24 rounded-[32px] border-4 border-white shadow-xl overflow-hidden bg-white relative z-10">
                <span className="grid h-full place-items-center bg-gradient-to-br from-sky-100 to-emerald-100 text-3xl font-extrabold text-teal-800">{profileName.split(/\s+/).slice(0,2).map(word=>word[0]).join("").toUpperCase()}</span>
              </div>
            </motion.div>
            
            <div className="flex-1">
              <motion.h1 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="text-3xl font-extrabold tracking-tight text-slate-800 mb-2"
              >
                {profileName}
              </motion.h1>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl inline-flex items-center gap-2 border border-slate-100 shadow-sm cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-[#4CA1D9]" />
                <span className="text-sm font-bold text-slate-700 tracking-wide">{rows.find(r=>r.category==="Enrolment")?.details||"Student"}</span>
              </motion.div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-2 ml-1">School records</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="px-6 pb-6 space-y-6"
        >
          {/* Interactive Attendance Dashboard */}
          <motion.div variants={itemVariants}>
            <motion.div
              role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onNavigateToAttendance()}}} onClick={onNavigateToAttendance}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80 cursor-pointer relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#4CA1D9]/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-[#4CA1D9] to-[#3A86FF] p-2.5 rounded-2xl shadow-lg shadow-[#4CA1D9]/20">
                    <CalendarDays className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-slate-800 font-extrabold text-lg tracking-tight">Attendance</h3>
                </div>
                <div className="text-right">
                  <span className="text-[#4CA1D9] font-black text-3xl">{attendanceData.percentage===null?"—":attendanceData.percentage+"%"}</span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">This Month</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 items-center bg-white/50 backdrop-blur-md rounded-2xl p-3 border border-white">
                {[
                  { label: 'Present', count: attendanceData.present, color: 'bg-[#88BCA1]' },
                  { label: 'Absent', count: attendanceData.absent, color: 'bg-[#FF6B6B]' },
                  {label:'Late',count:attendanceData.late,color:'bg-sky-500'},
                  { label: 'Holiday', count: attendanceData.holiday, color: 'bg-[#FFD166]' }
                ].map((stat, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${stat.color} shadow-sm`} />
                    <span className="text-xs font-bold text-slate-600">{stat.count} {stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Academic Performance Hub */}
          <motion.div variants={itemVariants}>
            <motion.div
              role="button" tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onNavigateToAcademics()}}} onClick={onNavigateToAcademics}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80 cursor-pointer relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-[#88BCA1] to-[#6D9B81] p-2.5 rounded-2xl shadow-lg shadow-[#88BCA1]/20">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-slate-800 font-extrabold text-lg tracking-tight">Academics</h3><span className="text-xs text-slate-600">Latest results</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-full group-hover:bg-[#88BCA1]/10 transition-colors">
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#88BCA1]" />
                </div>
              </div>
              
              <div className="space-y-4">
                {marksError&&<p role="alert">{marksError}</p>}{!unitTests.length&&<p className="text-sm text-slate-500">{marksLoading?"Loading marks…":"No marks published yet."}</p>}
                {unitTests.map((test, index) => (
                  <div key={index} className="relative">
                    <div className="flex justify-between items-end mb-2">
                      <span className="font-bold text-slate-700 text-sm">{test.subject}</span>
                      <span className="font-extrabold text-slate-800 text-sm">{test.score} <span className="text-slate-400 text-xs font-medium">/ {test.outOf}</span></span>
                    </div>
                    <div className="h-3 bg-slate-100/50 rounded-full overflow-hidden shadow-inner backdrop-blur-sm">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(test.score / test.outOf) * 100}%` }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${test.color} rounded-full relative`}
                      >
                        <motion.div 
                          animate={{ x: ["0%", "100%"] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100/50">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 bg-gradient-to-r from-[#4CA1D9]/10 to-[#88BCA1]/10 hover:from-[#4CA1D9]/20 hover:to-[#88BCA1]/20 text-[#4CA1D9] rounded-2xl text-sm font-extrabold transition-all flex items-center justify-center gap-2"
                >
                  <TrendingUp className="w-4 h-4" />
                  Detailed Analysis
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          {/* Assignments Hub - NEW */}
          {onNavigateToAssignments && (
            <motion.div variants={itemVariants}>
              <motion.div
                onClick={onNavigateToAssignments}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80 cursor-pointer relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform" />
                
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5 rounded-2xl shadow-lg shadow-indigo-500/20">
                      <ClipboardList className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-slate-800 font-extrabold text-lg tracking-tight">Assignments</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Submit your work</p>
                    </div>
                  </div>
                  <div className="bg-amber-50 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                    <span className="text-amber-700 font-black text-sm">3 Due</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 border border-white">
                    <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center mb-3">
                      <Clock className="w-5 h-5 text-indigo-600" />
                    </div>
                    <p className="text-2xl font-black text-slate-800">{rows.filter(r=>r.category==="Assignment"&&r.taskId).length}</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Published</p>
                  </div>
                  <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 border border-white">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-2xl font-black text-slate-800">{rows.filter(r=>r.category==="Marks"&&r.taskId).length}</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Graded</p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100/50">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-2xl text-sm font-extrabold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
                  >
                    <Upload className="w-4 h-4" />
                    Submit Assignments
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}

          <button className="flex w-full items-center gap-3 rounded-3xl bg-white p-5 font-extrabold shadow-sm" onClick={()=>onNavigateToChat({teacher:"School"})}><MessageSquare className="text-teal-700"/>School messages<ChevronRight className="ml-auto"/></button>
          {/* Co-Scholastic & Announcements Grid */}
          <div className="grid grid-cols-1 gap-6">
            <motion.div variants={itemVariants}>
              <motion.div
                onClick={onNavigateToActivities}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80 cursor-pointer h-full"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-gradient-to-br from-[#9B5DE5] to-[#7B2CBF] p-2.5 rounded-2xl shadow-lg shadow-[#9B5DE5]/20">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-slate-800 font-extrabold text-lg tracking-tight">Activities</h3>
                </div>
                <div className="space-y-3">
                  {!coScholastic.length&&<p>No activities published yet.</p>}{coScholastic.map((activity, idx) => (
                    <motion.div 
                      key={idx} 
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-4 p-3 rounded-[20px] bg-white border border-slate-100 hover:border-[#9B5DE5]/30 transition-colors"
                    >
                      <div className="text-3xl bg-slate-50 p-2 rounded-2xl">{activity.icon}</div>
                      <div className="flex-1">
                        <h4 className="text-sm font-extrabold text-slate-800">{activity.activity}</h4>
                        <p className="text-[11px] text-[#9B5DE5] font-bold mt-0.5 uppercase tracking-wider">{activity.award}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div 
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 3 }}
                    className="bg-gradient-to-br from-[#FF6B6B] to-[#EF233C] p-2.5 rounded-2xl shadow-lg shadow-[#FF6B6B]/20"
                  >
                    <BellRing className="w-6 h-6 text-white" />
                  </motion.div>
                  <h3 className="text-slate-800 font-extrabold text-lg tracking-tight">Notice Board</h3>
                </div>
                <div className="space-y-4 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                  {!announcements.length&&<p>No notices yet.</p>}{announcements.map((announcement, idx) => (
                    <motion.div 
                      key={idx} 
                      onHoverStart={() => setHoveredAnnouncement(idx)}
                      onHoverEnd={() => setHoveredAnnouncement(null)}
                      className="flex items-start gap-4 p-3 rounded-[20px] hover:bg-white transition-colors cursor-pointer"
                    >
                      <motion.div 
                        animate={hoveredAnnouncement === idx ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                        className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner
                          ${announcement.type === 'holiday' ? 'bg-[#FFD166]/20 text-[#FF9F1C]' : 
                            announcement.type === 'event' ? 'bg-[#4CA1D9]/20 text-[#3A86FF]' : 
                            'bg-[#88BCA1]/20 text-[#6D9B81]'}
                        `}
                      >
                        {announcement.type === 'holiday' ? <AlertCircle className="w-6 h-6" /> : 
                         announcement.type === 'event' ? <CalendarDays className="w-6 h-6" /> : 
                         <BookOpen className="w-6 h-6" />}
                      </motion.div>
                      <div className="flex-1 pt-1">
                        <h4 className="text-sm font-bold text-slate-800 leading-snug">{announcement.title}</h4><p className="break-words text-sm text-slate-600">{announcement.details}</p>
                        <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-wider">{announcement.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {rows.filter(r=>["Discipline","Study plan","Subject details"].includes(r.category)).map(r=><article key={r.id} className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm font-bold text-teal-700">{r.category} · {r.date}</p>
            <h3 className="my-2 font-extrabold">{r.title}</h3><p className="whitespace-pre-line break-words">{r.details}</p>
          </article>)}
        </motion.div>

        <BottomNavbar activeTab="erp" onTabChange={onTabChange} />

        <style>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(0,0,0,0.02);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(0,0,0,0.1);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(0,0,0,0.2);
          }
        `}</style>
      </div>
    </div>
  );
}
