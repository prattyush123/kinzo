import { useState, useEffect } from 'react';
import { Calendar, Check, X, Clock, TrendingUp, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { 
  getStudentAttendance, 
  getAttendanceStats,
  subscribeToAttendance,
  type AttendanceRecord 
} from '../utils/supabase/attendance';

interface StudentAttendanceViewerProps {
  studentId: string;
  studentName: string;
}

export function StudentAttendanceViewer({ studentId, studentName }: StudentAttendanceViewerProps) {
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

  // Subscribe to real-time updates
  useEffect(() => {
    const unsubscribe = subscribeToAttendance(studentId, (payload) => {
      console.log('Real-time attendance update received:', payload);
      loadAttendance();
      loadStats();
    });

    return () => {
      unsubscribe();
    };
  }, [studentId]);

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 border border-white/40 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-1">My Attendance</h2>
            <p className="text-sm text-slate-500">Real-time attendance tracking</p>
          </div>
          <div className="flex gap-2">
            {(['week', 'month', 'all'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                  dateRange === range
                    ? 'bg-[#5EB8F5] text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {range === 'week' ? 'Week' : range === 'month' ? 'Month' : 'All'}
              </button>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-4 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-slate-400" />
            </div>
            <div className="text-3xl font-bold text-slate-800">{stats.total}</div>
            <div className="text-xs font-semibold text-slate-500">Total Days</div>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-4 border border-emerald-200">
            <div className="flex items-center justify-between mb-2">
              <Check className="w-8 h-8 text-emerald-500" />
            </div>
            <div className="text-3xl font-bold text-emerald-700">{stats.present}</div>
            <div className="text-xs font-semibold text-emerald-600">Present</div>
          </div>

          <div className="bg-gradient-to-br from-rose-50 to-rose-100 rounded-2xl p-4 border border-rose-200">
            <div className="flex items-center justify-between mb-2">
              <X className="w-8 h-8 text-rose-500" />
            </div>
            <div className="text-3xl font-bold text-rose-700">{stats.absent}</div>
            <div className="text-xs font-semibold text-rose-600">Absent</div>
          </div>

          <div className="bg-gradient-to-br from-[#5EB8F5]/10 to-[#5EB8F5]/20 rounded-2xl p-4 border border-[#5EB8F5]/30">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-[#4CA1D9]" />
            </div>
            <div className="text-3xl font-bold text-[#4CA1D9]">{stats.percentage.toFixed(0)}%</div>
            <div className="text-xs font-semibold text-[#4CA1D9]">Attendance</div>
          </div>
        </div>
      </div>

      {/* Attendance Records */}
      <div className="bg-white/70 backdrop-blur-xl rounded-3xl border border-white/40 shadow-lg overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#4CA1D9]" />
            Attendance Records
          </h3>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-[#5EB8F5] border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-slate-500 mt-4 font-medium">Loading attendance...</p>
            </div>
          ) : attendance.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-600 mb-2">No Attendance Records</h3>
              <p className="text-slate-400">Your attendance records will appear here</p>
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
                        <div className="text-sm text-slate-500 mt-1">{record.notes}</div>
                      )}
                      <div className="text-xs text-slate-400 mt-1">
                        Marked {new Date(record.marked_at).toLocaleTimeString()}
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
