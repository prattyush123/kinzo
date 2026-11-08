import {linkedRecords} from "../components/SchoolRecords";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { useERP } from "../contexts/ERPContext";
import { StudentAttendanceViewer } from "../components/StudentAttendanceViewer";

interface AttendancePageProps {
  onBack: () => void;
  studentId?: string;
  studentName?: string;
}

export function AttendancePage(props: AttendancePageProps) {
  return linkedRecords("Attendance",props.onBack) ?? <SampleAttendancePage {...props}/>;
}

function SampleAttendancePage({ onBack, studentId, studentName }: AttendancePageProps) {
  // If we have student ID, show real-time attendance from Supabase
  if (studentId && studentName) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] p-4 pb-24">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="mb-6 flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to ERP
          </button>
          
          <StudentAttendanceViewer studentId={studentId} studentName={studentName} />
        </div>
      </div>
    );
  }
  
  // Otherwise, show legacy view
  const { getAttendanceByMonth } = useERP();
  
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  const [currentMonthIdx, setCurrentMonthIdx] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const handlePrevMonth = () => {
    if (currentMonthIdx === 0) {
      setCurrentMonthIdx(11);
      setCurrentYear(y => y - 1);
    } else {
      setCurrentMonthIdx(m => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIdx === 11) {
      setCurrentMonthIdx(0);
      setCurrentYear(y => y + 1);
    } else {
      setCurrentMonthIdx(m => m + 1);
    }
  };

  // Get real attendance data from context
  const monthAttendance = getAttendanceByMonth(currentMonthIdx, currentYear);
  
  // Calculate stats
  const present = monthAttendance.filter(r => r.status === 'present').length;
  const absent = monthAttendance.filter(r => r.status === 'absent').length;
  const holiday = monthAttendance.filter(r => r.status === 'holiday').length;
  const percentage = present + absent > 0 ? Math.round((present / (present + absent)) * 100) : 0;
  
  const monthData = { present, absent, holiday, percentage };

  // Build calendar structure
  const daysInMonthCount = new Date(currentYear, currentMonthIdx + 1, 0).getDate();
  const calendarData: { day: number; status: 'present' | 'absent' | 'holiday' | null }[] = [];
  
  for (let day = 1; day <= daysInMonthCount; day++) {
    const dateStr = `${currentYear}-${String(currentMonthIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const record = monthAttendance.find(r => r.date === dateStr);
    calendarData.push({
      day,
      status: record?.status || null,
    });
  }

  // Get the starting day of the week for padding the calendar
  const startDayOfWeek = new Date(currentYear, currentMonthIdx, 1).getDay();
  // Adjust so Monday is 0, Sunday is 6
  const adjustedStartDay = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
  const paddingDays = Array.from({ length: adjustedStartDay }, (_, i) => i);

  return (
    <div className="min-h-screen bg-calm-gradient pb-24">
      <div className="max-w-lg mx-auto bg-white min-h-screen shadow-sm">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#3A86FF] to-[#A7C7A9] p-6 text-white sticky top-0 z-10 rounded-b-[30px] shadow-md">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 bg-white/20 rounded-full backdrop-blur-sm">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Detailed Attendance</h1>
              <p className="text-sm opacity-90">Track your daily presence</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Month Selector */}
          <div className="flex items-center justify-between mb-8 bg-soft-blue/50 p-2 rounded-2xl">
            <button onClick={handlePrevMonth} className="p-2 bg-white rounded-xl shadow-sm text-calm-blue hover:bg-calm-blue hover:text-white transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <h2 className="text-lg font-bold text-deep-navy">{months[currentMonthIdx]} {currentYear}</h2>
            </div>
            <button onClick={handleNextMonth} className="p-2 bg-white rounded-xl shadow-sm text-calm-blue hover:bg-calm-blue hover:text-white transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-4 gap-3 mb-8">
            <div className="bg-white border border-gray-100 p-3 rounded-[20px] text-center shadow-sm">
              <div className="text-2xl font-bold text-calm-blue">{monthData.percentage}%</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">Attendance</div>
            </div>
            <div className="bg-[#E8F5E9] border border-[#C8E6CA] p-3 rounded-[20px] text-center">
              <div className="text-xl font-bold text-[#2E7D32]">{monthData.present}</div>
              <div className="text-[10px] text-[#2E7D32]/80 uppercase tracking-wider mt-1">Present</div>
            </div>
            <div className="bg-[#FFEBEE] border border-[#FFCDD2] p-3 rounded-[20px] text-center">
              <div className="text-xl font-bold text-[#C62828]">{monthData.absent}</div>
              <div className="text-[10px] text-[#C62828]/80 uppercase tracking-wider mt-1">Absent</div>
            </div>
            <div className="bg-[#FFF8E1] border border-[#FFECB3] p-3 rounded-[20px] text-center">
              <div className="text-xl font-bold text-[#F9A825]">{monthData.holiday}</div>
              <div className="text-[10px] text-[#F9A825]/80 uppercase tracking-wider mt-1">Holiday</div>
            </div>
          </div>

          {/* Calendar View */}
          <motion.div 
            key={`${currentMonthIdx}-${currentYear}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-gray-100 rounded-[30px] p-6 shadow-sm"
          >
            <div className="grid grid-cols-7 gap-y-4 gap-x-2 mb-4">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                <div key={`header-${i}`} className="text-center text-xs text-gray-400 font-medium">
                  {day}
                </div>
              ))}
              
              {/* Empty cells for starting day offset */}
              {paddingDays.map((_, i) => (
                <div key={`pad-${i}`} className="aspect-square" />
              ))}
              
              {/* Actual days */}
              {calendarData.map((dayData, i) => (
                <div key={i} className="flex flex-col items-center justify-center gap-1 group relative">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium cursor-default transition-transform hover:scale-110
                      ${dayData.status === 'present' ? 'bg-[#E8F5E9] text-[#2E7D32]' : ''}
                      ${dayData.status === 'absent' ? 'bg-[#FFEBEE] text-[#C62828] ring-2 ring-[#FFCDD2] ring-offset-2' : ''}
                      ${dayData.status === 'holiday' ? 'bg-[#FFF8E1] text-[#F9A825]' : ''}
                    `}
                  >
                    {dayData.day}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <div className="mt-6 bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-calm-blue" /> Monthly Note
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Your attendance is above the 85% requirement. Keep up the good work! Missing classes can impact your learning streak.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}