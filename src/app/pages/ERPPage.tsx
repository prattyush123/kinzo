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
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function ERPPage({ onTabChange, onNavigateToAttendance, onNavigateToAcademics, onNavigateToActivities, onNavigateToChat, onNavigateToAssignments }: ERPPageProps) {
  const { student, attendance, academics, messages, activities, announcements, behavior } = useERP();
  const [hoveredAnnouncement, setHoveredAnnouncement] = useState<number | null>(null);
  
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthAttendance = attendance.filter(record => {
    const recordDate = new Date(record.date);
    return recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear;
  });
  
  const present = monthAttendance.filter(r => r.status === 'present').length;
  const absent = monthAttendance.filter(r => r.status === 'absent').length;
  const holiday = monthAttendance.filter(r => r.status === 'holiday').length;
  const percentage = present + absent > 0 ? Math.round((present / (present + absent)) * 100) : 0;
  
  const attendanceData = { total: monthAttendance.length, present, absent, holiday, percentage };

  const unitTests = ['Mathematics', 'Science', 'English', 'Social Science'].map(subject => {
    const records = academics.filter(ac => ac.subject === subject && ac.assessmentType === 'unit-test-2');
    const record = records[records.length - 1];
    return {
      subject,
      score: record?.score || 0,
      outOf: record?.maxScore || 40,
      color: subject === 'Mathematics' ? 'from-[#4CA1D9] to-[#3A86FF]' : 
             subject === 'Science' ? 'from-[#88BCA1] to-[#6D9B81]' : 
             subject === 'English' ? 'from-[#FFD166] to-[#FF9F1C]' : 'from-[#FF6B6B] to-[#EF233C]'
    };
  });

  const teacherComm = messages.slice(0, 2).map(msg => ({
    teacher: msg.teacherName,
    teacherId: msg.teacherId,
    message: msg.text,
    date: formatTimestamp(msg.timestamp),
  }));

  const coScholastic = activities.slice(0, 3);
  const latestBehavior = behavior[0] || { rating: 'Excellent', remarks: 'Very attentive in class and helpful to peers.', points: 98 };
  const daysInMonth = monthAttendance.slice(0, 28).map(record => record.status); // Just show 4 weeks for layout symmetry
  
  function formatTimestamp(timestamp: string) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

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
                <ImageWithFallback
                  src={student?.photo || ''}
                  alt={student?.name || 'Student'}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            
            <div className="flex-1">
              <motion.h1 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="text-3xl font-extrabold tracking-tight text-slate-800 mb-2"
              >
                {student?.name}
              </motion.h1>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="bg-white/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl inline-flex items-center gap-2 border border-slate-100 shadow-sm cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-[#4CA1D9]" />
                <span className="text-sm font-bold text-slate-700 tracking-wide">Grade {student?.grade} - {student?.section}</span>
              </motion.div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mt-2 ml-1">Roll No: {student?.rollNo}</p>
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
              onClick={onNavigateToAttendance}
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
                  <span className="text-[#4CA1D9] font-black text-3xl">{attendanceData.percentage}%</span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">This Month</p>
                </div>
              </div>
              
              {/* Interactive Calendar Grid */}
              <div className="grid grid-cols-7 gap-2 mb-5">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                  <div key={`header-${i}`} className="text-center text-[10px] text-slate-400 font-bold uppercase">
                    {day}
                  </div>
                ))}
                {daysInMonth.map((status, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.2, zIndex: 10 }}
                    className={`aspect-square rounded-xl flex items-center justify-center text-xs font-bold transition-colors cursor-default shadow-sm border border-transparent
                      ${status === 'present' ? 'bg-[#88BCA1]/20 text-[#6D9B81] hover:border-[#88BCA1]' : ''}
                      ${status === 'absent' ? 'bg-[#FF6B6B]/20 text-[#EF233C] hover:border-[#FF6B6B]' : ''}
                      ${status === 'holiday' ? 'bg-[#FFD166]/20 text-[#FF9F1C] hover:border-[#FFD166]' : ''}
                    `}
                  >
                    {i + 1}
                  </motion.div>
                ))}
              </div>
              
              <div className="flex justify-between items-center bg-white/50 backdrop-blur-md rounded-2xl p-3 border border-white">
                {[
                  { label: 'Present', count: attendanceData.present, color: 'bg-[#88BCA1]' },
                  { label: 'Absent', count: attendanceData.absent, color: 'bg-[#FF6B6B]' },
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
              onClick={onNavigateToAcademics}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80 cursor-pointer relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-[#88BCA1] to-[#6D9B81] p-2.5 rounded-2xl shadow-lg shadow-[#88BCA1]/20">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-slate-800 font-extrabold text-lg tracking-tight">Academics</h3>
                </div>
                <div className="bg-slate-50 p-2 rounded-full group-hover:bg-[#88BCA1]/10 transition-colors">
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#88BCA1]" />
                </div>
              </div>
              
              <div className="space-y-4">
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
                        transition={{ duration: 1.5, ease: "easeOut" }}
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
                    <p className="text-2xl font-black text-slate-800">3</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending</p>
                  </div>
                  <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 border border-white">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <p className="text-2xl font-black text-slate-800">12</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Completed</p>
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

          {/* Interactive Teacher Communication */}
          <motion.div variants={itemVariants}>
            <div className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-gradient-to-br from-[#FFD166] to-[#FF9F1C] p-2.5 rounded-2xl shadow-lg shadow-[#FFD166]/20">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-slate-800 font-extrabold text-lg tracking-tight">Direct Messages</h3>
              </div>
              
              <div className="space-y-3">
                {teacherComm.map((msg, idx) => (
                  <motion.div 
                    key={idx} 
                    onClick={() => onNavigateToChat(msg)}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-4 rounded-[20px] bg-white/80 border border-white shadow-sm cursor-pointer group hover:shadow-md transition-all relative overflow-hidden"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#4CA1D9] to-[#88BCA1] opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.teacher}&backgroundColor=e3f2fd`} alt={msg.teacher} />
                        </div>
                        <span className="font-extrabold text-sm text-slate-800">{msg.teacher}</span>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-lg flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {msg.date}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 font-medium pl-10 line-clamp-1">{msg.message}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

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
                  {coScholastic.map((activity, idx) => (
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
                  {announcements.map((announcement, idx) => (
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
                        <h4 className="text-sm font-bold text-slate-800 leading-snug">{announcement.title}</h4>
                        <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-wider">{announcement.date}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* AI Smart Plan (If exists) */}
          <AnimatePresence>
            {useERP().smartPlans && (
              <motion.div variants={itemVariants} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[32px] p-6 shadow-xl relative overflow-hidden text-white">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md border border-white/20">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-lg tracking-tight">AI Smart Study Plan</h3>
                        <p className="text-xs text-indigo-100 font-bold">{useERP().smartPlans.title}</p>
                      </div>
                    </div>
                    <div className="space-y-2 mt-4">
                      {useERP().smartPlans.schedule.map((item: any, idx: number) => (
                        <div key={idx} className="bg-white/20 backdrop-blur-md rounded-xl p-3 flex items-center gap-4">
                          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold text-sm">{item.day}</div>
                          <div className="font-semibold text-sm leading-tight">{item.task}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Discipline Alerts */}
          <AnimatePresence>
            {useERP().discipline && useERP().discipline.length > 0 && (
              <motion.div variants={itemVariants} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="bg-gradient-to-br from-rose-500 to-red-600 rounded-[32px] p-6 shadow-xl relative overflow-hidden text-white">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md border border-white/20">
                        <AlertCircle className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-extrabold text-lg tracking-tight">Discipline Alert</h3>
                    </div>
                    {useERP().discipline.map((d: any, idx: number) => (
                      <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[24px] p-5 mb-3 last:mb-0">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-rose-100 text-sm">{d.type}</span>
                          <span className="text-xs font-bold text-white/70">{d.date}</span>
                        </div>
                        <p className="text-sm font-medium leading-relaxed">{d.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Glowing Behavior Card */}
          <motion.div variants={itemVariants}>
            <motion.div 
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-gradient-to-br from-[#88BCA1] to-[#6D9B81] rounded-[32px] p-6 shadow-xl relative overflow-hidden text-white"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md border border-white/20">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-extrabold text-lg tracking-tight">Conduct & Discipline</h3>
                </div>
                
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[24px] p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-white/90">Current Rating</span>
                    <motion.span 
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="px-3 py-1 bg-white text-[#6D9B81] text-xs font-black rounded-full flex items-center gap-1 shadow-sm"
                    >
                      <CheckCircle2 className="w-4 h-4" /> {latestBehavior.rating}
                    </motion.span>
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed font-medium">
                    "{latestBehavior.remarks}"
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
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