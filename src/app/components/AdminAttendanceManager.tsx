import {localDate} from "../data/academic.mjs";
import {linkedStudents,schoolAttendance,publishBatch} from "./SchoolRecords";
import { useState, useEffect } from 'react';
import { Calendar, Check, X, Clock, Users, Save, Loader2, UserPlus } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import type {ConnectedStudent} from "../utils/supabase/attendance";

interface AdminAttendanceManagerProps {
  adminId: string;
  schoolId: string;
}

export function AdminAttendanceManager({ adminId, schoolId }: AdminAttendanceManagerProps) {
  const [students, setStudents] = useState<ConnectedStudent[]>([]);
  const [selectedDate, setSelectedDate] = useState(localDate());
  const [attendance, setAttendance] = useState<{ [studentId: string]: 'present' | 'absent' | 'late' | 'holiday' }>({});
  const [notes, setNotes] = useState<{ [studentId: string]: string }>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load connected students
  useEffect(() => {
    loadStudents();
  }, [adminId]);

  // Load attendance for selected date
  useEffect(() => {
    let active=true;
    setLoading(true);setAttendance({});setNotes({});
    loadAttendance(()=>active);
    return ()=>{active=false};
  }, [selectedDate, schoolId]);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const data = linkedStudents().map(r=>({id:r.room,student_id:r.room,student_name:r.name+(r.demoId?" · Demo":""),student_email:"",status:"active",class_section:r.classSection||"",roll_number:r.rollNumber||"",connected_at:""}));
      setStudents(data);
    } catch (error) {
      console.error('Error loading students:', error);
      toast.error('Failed to load students');
    }
  };

  const loadAttendance = async (active:()=>boolean) => {
    try {
      const records = await schoolAttendance(selectedDate);
      const attendanceMap: { [key: string]: 'present' | 'absent' | 'late' | 'holiday' } = {};
      const notesMap: { [key: string]: string } = {};
      
      records.forEach(record => {
        attendanceMap[record.student_id] = record.status;
        if (record.notes) {
          notesMap[record.student_id] = record.notes;
        }
      });
      
      if(!active())return;
      setAttendance(attendanceMap);
      setNotes(notesMap);
    } catch (error) {
      if(active())toast.error('Could not load attendance. Reopen this page to retry.');
    } finally {
      if(active())setLoading(false);
    }
  };

  const handleStatusChange = (studentId: string, status: 'present' | 'absent' | 'late' | 'holiday') => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleNoteChange = (studentId: string, note: string) => {
    setNotes(prev => ({ ...prev, [studentId]: note }));
  };

  const saveAttendance = async () => {
    setSaving(true);
    try {
      const records = students
        .filter(student => attendance[student.student_id])
        .map(student => ({
          studentId: student.student_id,
          schoolId,
          adminId,
          date: selectedDate,
          status: attendance[student.student_id],
          notes: notes[student.student_id] || undefined
        }));

      if (records.length === 0) {
        toast.warning('Please mark attendance for at least one student');
        setSaving(false);
        return;
      }

      await publishBatch(records.map(r=>({id:r.studentId,category:"Attendance",title:r.date,details:r.status+(r.notes?" · "+r.notes:""),extra:{date:r.date,status:r.status,notes:r.notes}})));
      toast.success("Attendance published");
    } catch (error: any) {
      console.error('Error saving attendance:', error);
      toast.error('Failed to save attendance');
    } finally {
      setSaving(false);
    }
  };

  const markAllPresent = () => {
    const allPresent: { [key: string]: 'present' } = {};
    students.forEach(student => {
      allPresent[student.student_id] = 'present';
    });
    setAttendance(allPresent);
    toast.success('Marked all students as present');
  };

  const getStatusColor = (status: 'present' | 'absent' | 'late' | 'holiday') => {
    switch (status) {
      case 'present': return 'bg-emerald-700';
      case 'absent': return 'bg-rose-700';
      case 'holiday': return 'bg-sky-600';
      case 'late': return 'bg-amber-800';
      default: return 'bg-slate-300';
    }
  };

  const getStatusIcon = (status: 'present' | 'absent' | 'late' | 'holiday') => {
    switch (status) {
      case 'present': return <Check className="w-4 h-4" />;
      case 'absent': return <X className="w-4 h-4" />;
      case 'holiday': return <Calendar size={16}/>;
      case 'late': return <Clock className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
        <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-800 mb-2">No Students Connected</h3>
        <p className="text-slate-500 mb-6">
          Connect students to your admin portal to start marking attendance
        </p>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition inline-flex items-center gap-2">
          <UserPlus className="w-5 h-5" />
          Connect Students
        </button>
      </div>
    );
  }

  const markedCount = Object.keys(attendance).length;
  const presentCount = Object.values(attendance).filter(s => s === 'present').length;
  const absentCount = Object.values(attendance).filter(s => s === 'absent').length;
  const lateCount = Object.values(attendance).filter(s => s === 'late').length;

  return (
    <div className="k-register space-y-6">
      {/* Header Controls */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-1">Attendance Management</h2>
            <p className="text-sm text-slate-500">Choose a date and mark each student. Save to update linked families.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
              <Calendar className="w-4 h-4 text-slate-500" />
              <input
                aria-label="Attendance date" type="date"
                disabled={saving} value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                max={localDate()}
                className="bg-transparent font-semibold text-slate-800 outline-none"
              />
            </div>
            <button
              onClick={markAllPresent}
              className="px-4 py-2 bg-emerald-50 text-emerald-700 font-bold rounded-xl hover:bg-emerald-100 transition"
            >
              Mark All Present
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <div className="text-2xl font-bold text-slate-800">{students.length}</div>
            <div className="text-xs font-semibold text-slate-500">Total Students</div>
          </div>
          <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
            <div className="text-2xl font-bold text-emerald-700">{presentCount}</div>
            <div className="text-xs font-semibold text-emerald-600">Present</div>
          </div>
          <div className="bg-rose-50 rounded-xl p-3 border border-rose-100">
            <div className="text-2xl font-bold text-rose-700">{absentCount}</div>
            <div className="text-xs font-semibold text-rose-600">Absent</div>
          </div>
          <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
            <div className="text-2xl font-bold text-amber-700">{lateCount}</div>
            <div className="text-xs font-semibold text-amber-600">Late</div>
          </div>
        </div>
      </div>

      {/* Students List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Student</th>
                <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Class</th>
                <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Roll No.</th>
                <th className="text-center p-4 text-xs font-bold text-slate-600 uppercase">Status</th>
                <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Notes</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index,4)*0.025 }}
                  className="border-b border-slate-100 hover:bg-slate-50"
                >
                  <td className="p-4">
                    <div>
                      <div className="font-bold text-slate-800">{student.student_name}</div>
                      <div className="text-xs text-slate-500">{student.student_email}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full">
                      {student.class_section || 'N/A'}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="font-mono text-sm text-slate-600">
                      {student.roll_number || '-'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-2">
                      {(['present', 'absent', 'late', 'holiday'] as const).map((status) => (
                        <button
                          key={status}
                          onClick={() => handleStatusChange(student.student_id, status)}
                          className={`p-2 rounded-lg transition-all ${
                            attendance[student.student_id] === status
                              ? `${getStatusColor(status)} text-white shadow-sm`
                              : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                          }`}
                          aria-pressed={attendance[student.student_id]===status} aria-label={student.student_name+" "+status} title={status.charAt(0).toUpperCase() + status.slice(1)}
                        >
                          {getStatusIcon(status)}<span>{status}</span>
                        </button>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <input
                      type="text"
                      value={notes[student.student_id] || ''}
                      onChange={(e) => handleNoteChange(student.student_id, e.target.value)}
                      aria-label={student.student_name+" attendance note"} placeholder="Add note..."
                      className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={saveAttendance}
          disabled={saving || markedCount === 0}
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2 shadow-lg shadow-indigo-600/20"
        >
          {saving ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              Save Attendance ({markedCount}/{students.length})
            </>
          )}
        </button>
      </div>
    </div>
  );
}
