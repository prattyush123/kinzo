import {linkedRecords} from "../components/SchoolRecords";
import { useMemo, useState } from 'react';
import {
  ChevronLeft, ChevronRight, Calendar as CalendarIcon, FileText, Award, Bell,
  CheckCircle, Clock, ShieldAlert, TrendingUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ParentBottomNavbar } from '../components/ParentBottomNavbar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useERP } from '../contexts/ERPContext';

interface ParentERPPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function ParentERPPage(props: ParentERPPageProps) {
  return linkedRecords("",props.onBack) ?? <SampleParentERPPage {...props}/>;
}

function SampleParentERPPage({ onTabChange, onBack }: ParentERPPageProps) {
  const { attendance, academics, student, announcements, discipline, smartPlans } = useERP();

  // Calendar month navigation
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth()); // 0-indexed

  // ── Attendance helpers ────────────────────────────────────────────────────
  const monthAttendance = useMemo(() => {
    return attendance.filter(r => {
      const d = new Date(r.date);
      return d.getFullYear() === calYear && d.getMonth() === calMonth;
    });
  }, [attendance, calYear, calMonth]);

  const attendancePct = useMemo(() => {
    const school = attendance.filter(r => r.status !== 'holiday');
    const present = attendance.filter(r => r.status === 'present');
    if (school.length === 0) return 0;
    return Math.round((present.length / school.length) * 100);
  }, [attendance]);

  // Calendar grid helpers
  const firstDayOfMonth = new Date(calYear, calMonth, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  // Build a map date -> status for fast lookup
  const attendanceMap = useMemo(() => {
    const map: Record<string, string> = {};
    monthAttendance.forEach(r => { map[r.date] = r.status; });
    return map;
  }, [monthAttendance]);

  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
    else setCalMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
    else setCalMonth(m => m + 1);
  };

  // ── Marks helpers ─────────────────────────────────────────────────────────
  const examTypes = useMemo(() => Array.from(new Set(academics.map(a => a.assessmentType))), [academics]);

  const examSummary = useMemo(() => {
    return examTypes.map(examType => {
      const records = academics.filter(a => a.assessmentType === examType);
      if (records.length === 0) return null;
      const avg = records.reduce((sum, r) => sum + (r.score / r.maxScore) * 100, 0) / records.length;
      return {
        exam: examType.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        examType,
        avg: Math.round(avg),
        records,
      };
    }).filter(Boolean) as { exam: string; examType: string; avg: number; records: typeof academics }[];
  }, [academics, examTypes]);

  const examLabel: Record<string, { color: string; bg: string }> = {
    'unit-test-1': { color: 'text-emerald-600', bg: 'bg-emerald-50' },
    'unit-test-2': { color: 'text-indigo-600', bg: 'bg-indigo-50' },
    'term-1': { color: 'text-blue-600', bg: 'bg-blue-50' },
    'term-2': { color: 'text-purple-600', bg: 'bg-purple-50' },
    'final': { color: 'text-rose-600', bg: 'bg-rose-50' },
  };

  // ── Assignments (static) ──────────────────────────────────────────────────
  const assignments = [
    { id: 1, title: 'Maths Fractions Worksheet', due: 'Tomorrow', subject: 'Mathematics', status: 'pending' },
    { id: 2, title: 'Science Lab Report', due: 'In 3 days', subject: 'Science', status: 'completed' },
    { id: 3, title: 'History Essay', due: 'Next Week', subject: 'History', status: 'pending' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/50 via-white to-blue-50/50 pb-28 font-sans">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl sticky top-0 z-30 px-6 py-4 flex items-center shadow-sm border-b border-gray-100">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <div className="ml-2">
          <h1 className="text-xl font-bold text-gray-800">Academic ERP</h1>
          {student && <p className="text-xs text-gray-500 font-medium">{student.name} · {student.grade}</p>}
        </div>
      </div>

      <div className="p-6 max-w-lg mx-auto space-y-6">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full bg-white/50 backdrop-blur-md p-1 rounded-2xl border border-gray-200 shadow-sm h-12">
            <TabsTrigger value="overview" className="rounded-xl flex-1 h-full data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md">Overview</TabsTrigger>
            <TabsTrigger value="attendance" className="rounded-xl flex-1 h-full data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md">Attendance</TabsTrigger>
            <TabsTrigger value="exams" className="rounded-xl flex-1 h-full data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-md">Exams</TabsTrigger>
          </TabsList>

          {/* ── Overview Tab ── */}
          <TabsContent value="overview" className="mt-6 space-y-6">
            {/* Discipline Alerts */}
            <AnimatePresence>
              {discipline && discipline.length > 0 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                  className="bg-rose-50 border border-rose-200 rounded-3xl p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-rose-800 flex items-center gap-2 mb-3">
                    <ShieldAlert className="w-5 h-5" /> Discipline Alerts
                  </h3>
                  <div className="space-y-3">
                    {discipline.map((d: any, i: number) => (
                      <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-rose-100">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-rose-700 text-sm">{d.type}</span>
                          <span className="text-xs text-rose-500 font-bold">{d.date}</span>
                        </div>
                        <p className="text-sm text-gray-700">{d.description}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Smart Plan */}
            <AnimatePresence>
              {smartPlans && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                  className="bg-indigo-50 border border-indigo-200 rounded-3xl p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-indigo-800 flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5" /> AI Smart Plan Assigned
                  </h3>
                  <div className="bg-white rounded-2xl p-4 shadow-sm border border-indigo-100">
                    <h4 className="font-bold text-indigo-700 text-sm mb-1">{smartPlans.title}</h4>
                    <p className="text-xs text-indigo-500 font-bold mb-3">{smartPlans.focus}</p>
                    {Array.isArray(smartPlans.schedule) && (
                      <div className="space-y-2">
                        {smartPlans.schedule.map((item: any, idx: number) => (
                          <div key={idx} className="flex items-center gap-3 text-sm">
                            <div className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0">
                              {item.day}
                            </div>
                            <span className="text-gray-700 font-medium">{item.task}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Recent Marks Summary */}
            {examSummary.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-blue-500" /> Recent Exam Scores
                </h3>
                <div className="space-y-3">
                  {examSummary.slice(0, 3).map((mark) => {
                    const style = examLabel[mark.examType] ?? { color: 'text-gray-600', bg: 'bg-gray-50' };
                    return (
                      <div key={mark.examType} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-gray-800">{mark.exam}</p>
                          <p className="text-xs text-gray-500">{mark.records.length} subject{mark.records.length !== 1 ? 's' : ''}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${style.bg} ${style.color}`}>
                          {mark.avg}% avg
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Assignments */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-indigo-500" /> Current Assignments
              </h3>
              <div className="space-y-3">
                {assignments.map((item) => (
                  <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-indigo-500 mb-1">{item.subject}</p>
                      <p className="text-sm font-bold text-gray-800">{item.title}</p>
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Due: {item.due}
                      </p>
                    </div>
                    {item.status === 'completed'
                      ? <CheckCircle className="w-6 h-6 text-emerald-500" />
                      : <div className="px-3 py-1 bg-amber-50 text-amber-600 text-xs font-bold rounded-full border border-amber-200">Pending</div>
                    }
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Announcements */}
            {announcements.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
                  <Bell className="w-5 h-5 text-rose-500" /> School Announcements
                </h3>
                <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="space-y-5 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
                    {announcements.slice(0, 4).map((item) => (
                      <div key={item.id} className="relative flex items-start gap-4 pl-2">
                        <div className={`flex items-center justify-center w-9 h-9 rounded-full border-4 border-white shadow shrink-0 z-10 mt-0.5 ${item.type === 'holiday' ? 'bg-amber-400 text-white' : item.type === 'event' ? 'bg-rose-500 text-white' : 'bg-blue-100 text-blue-600'}`}>
                          <Bell className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-400 font-bold">{item.date}</p>
                          <h4 className="text-sm font-bold text-gray-800 mt-0.5">{item.title}</h4>
                          {item.description && <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </TabsContent>

          {/* ── Attendance Tab ── */}
          <TabsContent value="attendance" className="mt-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">

              {/* Month nav */}
              <div className="flex justify-between items-center mb-5">
                <button onClick={prevMonth} className="p-1.5 rounded-full hover:bg-gray-100 transition">
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div className="text-center">
                  <h3 className="text-base font-bold text-gray-800 flex items-center gap-1.5">
                    <CalendarIcon className="w-4 h-4 text-indigo-500" />
                    {MONTH_NAMES[calMonth]} {calYear}
                  </h3>
                  <p className="text-sm font-bold text-emerald-600 mt-0.5">{attendancePct}% overall attendance</p>
                </div>
                <button onClick={nextMonth} className="p-1.5 rounded-full hover:bg-gray-100 transition">
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 gap-1.5 mb-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d, i) => (
                  <div key={i} className="text-center text-xs font-bold text-gray-400">{d}</div>
                ))}
              </div>

              {/* Calendar cells */}
              <div className="grid grid-cols-7 gap-1.5">
                {/* Empty leading cells */}
                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {/* Day cells */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                  const status = attendanceMap[dateStr];
                  const isToday = dayNum === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
                  return (
                    <div
                      key={dayNum}
                      className={`aspect-square flex items-center justify-center rounded-xl text-xs font-bold transition-all
                        ${status === 'present' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : ''}
                        ${status === 'absent' ? 'bg-red-50 text-red-600 border border-red-200' : ''}
                        ${status === 'late' ? 'bg-amber-50 text-amber-700 border border-amber-200' : ''}
                        ${status === 'holiday' ? 'bg-gray-50 text-gray-400 border border-gray-100' : ''}
                        ${!status ? 'bg-white text-gray-400 border border-gray-50' : ''}
                        ${isToday ? 'ring-2 ring-indigo-400 ring-offset-1' : ''}
                      `}
                    >
                      {dayNum}
                    </div>
                  );
                })}
              </div>

              {/* Stats row */}
              <div className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-lg font-bold text-emerald-600">{monthAttendance.filter(r => r.status === 'present').length}</p>
                  <p className="text-xs text-gray-500 font-medium flex items-center justify-center gap-1">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full inline-block" /> Present
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold text-red-500">{monthAttendance.filter(r => r.status === 'absent').length}</p>
                  <p className="text-xs text-gray-500 font-medium flex items-center justify-center gap-1">
                    <span className="w-2 h-2 bg-red-400 rounded-full inline-block" /> Absent
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold text-amber-500">{monthAttendance.filter(r => r.status === 'late').length}</p>
                  <p className="text-xs text-gray-500 font-medium flex items-center justify-center gap-1">
                    <span className="w-2 h-2 bg-amber-400 rounded-full inline-block" /> Late
                  </p>
                </div>
              </div>
            </motion.div>
          </TabsContent>

          {/* ── Exams Tab ── */}
          <TabsContent value="exams" className="mt-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-blue-500" /> Academic Performance
              </h3>

              {examSummary.length === 0 ? (
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm text-center">
                  <p className="text-gray-400 text-sm">No exam records found.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {examSummary.map((mark) => {
                    const style = examLabel[mark.examType] ?? { color: 'text-gray-600', bg: 'bg-gray-50' };
                    return (
                      <div key={mark.examType} className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="font-bold text-gray-800">{mark.exam}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${style.bg} ${style.color}`}>
                            {mark.avg}% Aggregate
                          </span>
                        </div>
                        <div className="space-y-3">
                          {mark.records.map((rec) => {
                            const pct = Math.round((rec.score / rec.maxScore) * 100);
                            return (
                              <div key={rec.id}>
                                <div className="flex justify-between text-xs mb-1.5">
                                  <span className="font-semibold text-gray-600">{rec.subject}</span>
                                  <span className="font-bold text-gray-800">{rec.score}/{rec.maxScore}</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-1.5">
                                  <div
                                    className={`h-1.5 rounded-full ${pct >= 85 ? 'bg-indigo-500' : pct >= 70 ? 'bg-blue-500' : 'bg-amber-500'}`}
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      <ParentBottomNavbar activeTab="parent-erp" onTabChange={onTabChange} />
    </div>
  );
}