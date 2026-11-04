import { useState, useEffect } from 'react';
import { Users, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { getConnectedStudents, getAttendanceByDate } from '../utils/supabase/attendance';

interface AdminAttendanceQuickStatsProps {
  adminId: string;
  schoolId: string;
}

export function AdminAttendanceQuickStats({ adminId, schoolId }: AdminAttendanceQuickStatsProps) {
  const [stats, setStats] = useState({
    totalStudents: 0,
    markedToday: 0,
    presentToday: 0,
    absentToday: 0,
    lateToday: 0,
    attendanceRate: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, [adminId, schoolId]);

  const loadStats = async () => {
    setLoading(true);
    try {
      // Get total connected students
      const students = await getConnectedStudents(adminId);
      const totalStudents = students.length;

      // Get today's attendance
      const today = new Date().toISOString().split('T')[0];
      const todayAttendance = await getAttendanceByDate(schoolId, today);

      const markedToday = todayAttendance.length;
      const presentToday = todayAttendance.filter(r => r.status === 'present').length;
      const absentToday = todayAttendance.filter(r => r.status === 'absent').length;
      const lateToday = todayAttendance.filter(r => r.status === 'late').length;
      
      const attendanceRate = markedToday > 0 ? (presentToday / markedToday) * 100 : 0;

      setStats({
        totalStudents,
        markedToday,
        presentToday,
        absentToday,
        lateToday,
        attendanceRate
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-slate-200 rounded w-1/3"></div>
          <div className="grid grid-cols-4 gap-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-slate-100 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Today's Attendance</h3>
          <p className="text-sm text-slate-500">
            {stats.markedToday} of {stats.totalStudents} students marked
          </p>
        </div>
        <div className="text-right">
          <div className={`text-3xl font-bold ${
            stats.attendanceRate >= 90 ? 'text-emerald-600' : 
            stats.attendanceRate >= 75 ? 'text-amber-600' : 
            'text-rose-600'
          }`}>
            {stats.attendanceRate.toFixed(0)}%
          </div>
          <div className="text-xs text-slate-500">Attendance Rate</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-4 border border-indigo-200"
        >
          <div className="flex items-center justify-between mb-2">
            <Users className="w-6 h-6 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold text-indigo-700">{stats.totalStudents}</div>
          <div className="text-xs font-semibold text-indigo-600">Total Students</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200"
        >
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-6 h-6 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-emerald-700">{stats.presentToday}</div>
          <div className="text-xs font-semibold text-emerald-600">Present</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-rose-50 to-rose-100 rounded-xl p-4 border border-rose-200"
        >
          <div className="flex items-center justify-between mb-2">
            <XCircle className="w-6 h-6 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-rose-700">{stats.absentToday}</div>
          <div className="text-xs font-semibold text-rose-600">Absent</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200"
        >
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-6 h-6 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-amber-700">{stats.lateToday}</div>
          <div className="text-xs font-semibold text-amber-600">Late</div>
        </motion.div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-slate-500 mb-2">
          <span>Attendance Progress</span>
          <span>{stats.markedToday}/{stats.totalStudents} marked</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(stats.markedToday / Math.max(stats.totalStudents, 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
          />
        </div>
      </div>

      {/* Quick Actions */}
      {stats.markedToday < stats.totalStudents && (
        <div className="mt-4 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
          <p className="text-xs text-indigo-700 font-medium">
            ⚡ {stats.totalStudents - stats.markedToday} students pending attendance for today
          </p>
        </div>
      )}
    </div>
  );
}
