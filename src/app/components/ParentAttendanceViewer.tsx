import { useState, useEffect } from 'react';
import { Calendar, Check, X, Clock, TrendingUp, Users, AlertCircle, User } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  getStudentAttendance, 
  getAttendanceStats,
  subscribeToAttendance,
  type AttendanceRecord 
} from '../utils/supabase/attendance';

interface ParentAttendanceViewerProps {
  studentId: string;
  studentName: string;
}

export function ParentAttendanceViewer({ studentId, studentName }: ParentAttendanceViewerProps) {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    present: 0,
    absent: 0,
    late: 0,
    percentage: 0
  });
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<'week' | 'month' | 'all'>('month');

  useEffect(() => {
    loadAttendance();
    loadStats();
  }, [studentId, dateRange]);

  // Subscribe to real-time updates and show notification
  useEffect(() => {
    const unsubscribe = subscribeToAttendance(studentId, (payload) => {
      console.log('Real-time attendance update for child:', payload);
      
      // Show notification to parent
      if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
        const status = payload.new?.status;
        const date = payload.new?.date;
        
        if (status && date) {
          const statusEmoji = status === 'present' ? '✅' : status === 'absent' ? '❌' : '⏰';
          toast(`${statusEmoji} Attendance Update: ${studentName}`, {
            description: `Marked ${status} for ${new Date(date).toLocaleDateString()}`,
            duration: 5000,
          });
        }
      }
      
      loadAttendance();
      loadStats();
    });

    return () => {
      unsubscribe();
    };
  }, [studentId, studentName]);

  const getDateRange = () => {
    const endDate = new Date();
    const startDate = new Date();
    
    if (dateRange === 'week') {
      startDate.setDate(endDate.getDate() - 7);
    } else if (dateRange === 'month') {
      startDate.setMonth(endDate.getMonth() - 1);
    } else {
      startDate.setFullYear(endDate.getFullYear() - 1);
    }

    return {
      start: startDate.toISOString().split('T')[0],
      end: endDate.toISOString().split('T')[0]
    };
  };

  const loadAttendance = async () => {
    setLoading(true);
    try {
      const { start, end } = getDateRange();
      const data = await getStudentAttendance(studentId, start, end);
      setAttendance(data);
    } catch (error) {
      console.error('Error loading attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const { start, end } = getDateRange();
      const data = await getAttendanceStats(studentId, start, end);
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const getStatusColor = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present': return 'bg-emerald-500';
      case 'absent': return 'bg-rose-500';
      case 'late': return 'bg-amber-500';
    }
  };

  const getStatusTextColor = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present': return 'text-emerald-700';
      case 'absent': return 'text-rose-700';
      case 'late': return 'text-amber-700';
    }
  };

  const getStatusBgColor = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present': return 'bg-emerald-50 border-emerald-200';
      case 'absent': return 'bg-rose-50 border-rose-200';
      case 'late': return 'bg-amber-50 border-amber-200';
    }
  };

  const getStatusIcon = (status: 'present' | 'absent' | 'late') => {
    switch (status) {
      case 'present': return <Check className="w-5 h-5" />;
      case 'absent': return <X className="w-5 h-5" />;
      case 'late': return <Clock className="w-5 h-5" />;
    }
  };

  const getAttendanceHealth = () => {
    if (stats.percentage >= 90) return { color: 'text-emerald-600', message: 'Excellent attendance!', icon: '🌟' };
    if (stats.percentage >= 80) return { color: 'text-green-600', message: 'Good attendance', icon: '👍' };
    if (stats.percentage >= 70) return { color: 'text-amber-600', message: 'Needs improvement', icon: '⚠️' };
    return { color: 'text-rose-600', message: 'Critical - attention needed', icon: '🚨' };
  };

  const health = getAttendanceHealth();

  return (
    <div className="space-y-6">
      {/* Header with Child Info */}
      <div className="bg-gradient-to-br from-[#6EB88D] to-[#88CFA3] rounded-3xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl font-bold border-2 border-white">
              {studentName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{studentName}'s Attendance</h2>
              <p className="text-sm opacity-90">Real-time tracking</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold">{stats.percentage.toFixed(0)}%</div>
            <div className="text-sm opacity-90">Attendance Rate</div>
          </div>
        </div>

        {/* Health Status */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{health.icon}</span>
            <div>
              <div className="font-bold">{health.message}</div>
              <div className="text-xs opacity-75">Based on {dateRange === 'week' ? 'last 7 days' : dateRange === 'month' ? 'last month' : 'all time'}</div>
            </div>
          </div>
        </div>

        {/* Range Selector */}
        <div className="flex gap-2 mt-4">
          {(['week', 'month', 'all'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`flex-1 px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                dateRange === range
                  ? 'bg-white text-[#6EB88D] shadow-md'
                  : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20'
              }`}
            >
              {range === 'week' ? 'Week' : range === 'month' ? 'Month' : 'All Time'}
            </button>
          ))}
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-slate-400" />
          </div>
          <div className="text-3xl font-bold text-slate-800">{stats.total}</div>
          <div className="text-xs font-semibold text-slate-500">Total Days</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-4 border border-emerald-200 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <Check className="w-8 h-8 text-emerald-500" />
          </div>
          <div className="text-3xl font-bold text-emerald-700">{stats.present}</div>
          <div className="text-xs font-semibold text-emerald-600">Present</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-rose-50 to-rose-100 rounded-2xl p-4 border border-rose-200 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <X className="w-8 h-8 text-rose-500" />
          </div>
          <div className="text-3xl font-bold text-rose-700">{stats.absent}</div>
          <div className="text-xs font-semibold text-rose-600">Absent</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl p-4 border border-amber-200 shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-amber-500" />
          </div>
          <div className="text-3xl font-bold text-amber-700">{stats.late}</div>
          <div className="text-xs font-semibold text-amber-600">Late</div>
        </motion.div>
      </div>

      {/* Alert if attendance is low */}
      {stats.percentage < 85 && stats.total > 5 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 flex items-start gap-3"
        >
          <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-amber-900 mb-1">Attendance Below 85%</h3>
            <p className="text-sm text-amber-700">
              {studentName}'s attendance is below the recommended 85% threshold. Consider discussing this with the school to ensure regular attendance.
            </p>
          </div>
        </motion.div>
      )}

      {/* Attendance Records */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#6EB88D]" />
            Attendance History
          </h3>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-[#6EB88D] border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-slate-500 mt-4 font-medium">Loading attendance records...</p>
            </div>
          ) : attendance.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-600 mb-2">No Attendance Records</h3>
              <p className="text-slate-400">
                Attendance records for {studentName} will appear here once marked by the school
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {attendance.map((record, index) => (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-center justify-between p-4 rounded-2xl border-2 ${getStatusBgColor(record.status)}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${getStatusColor(record.status)} rounded-xl flex items-center justify-center text-white shadow-md`}>
                      {getStatusIcon(record.status)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">
                        {new Date(record.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                      {record.notes && (
                        <div className="text-sm text-slate-600 mt-1 italic">"{record.notes}"</div>
                      )}
                      <div className="text-xs text-slate-400 mt-1">
                        Marked at {new Date(record.marked_at).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                  <div className={`px-4 py-2 rounded-xl font-bold text-sm ${getStatusTextColor(record.status)} ${getStatusBgColor(record.status)}`}>
                    {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
