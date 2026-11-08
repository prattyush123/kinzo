import {linkedStudents,schoolAttendance,publishSchoolRecord} from "./SchoolRecords";
import { useState, useEffect } from 'react';
import { UserPlus, Users, Trash2, Loader2, Mail, User, BookOpen, Hash } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { 
  connectStudentToSchool, 
  getConnectedStudents, 
  type ConnectedStudent 
} from '../utils/supabase/attendance';

interface AdminStudentConnectorProps {
  adminId: string;
  schoolId: string;
}

export function AdminStudentConnector({ adminId, schoolId }: AdminStudentConnectorProps) {
  const [students, setStudents] = useState<ConnectedStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [adding, setAdding] = useState(false);

  // Form state
  const [uniqueCode, setUniqueCode] = useState('');
  const [classSection, setClassSection] = useState('');
  const [rollNumber, setRollNumber] = useState('');

  useEffect(() => {
    loadStudents();window.addEventListener("kinzo-roster",loadStudents);return()=>window.removeEventListener("kinzo-roster",loadStudents);
  }, [adminId]);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const data = linkedStudents().map(r=>({id:r.room,student_id:r.room,student_name:r.name,student_email:"",status:"active",class_section:"",roll_number:"",connected_at:""}));
      setStudents(data);
    } catch (error) {
      console.error('Error loading students:', error);
      toast.error('Failed to load connected students');
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async () => {
    if (!uniqueCode) {
      toast.error('Unique Code is required');
      return;
    }

    setAdding(true);
    try {
      const result = await connectStudentToSchool(
        adminId,
        uniqueCode.trim(),
        classSection.trim() || undefined,
        rollNumber.trim() || undefined
      );

      if (result.success) {
        toast.success(`Student connected successfully!`);
        setShowAddModal(false);
        resetForm();
        loadStudents();
      } else {
        toast.error(result.error || 'Failed to connect student');
      }
    } catch (error: any) {
      console.error('Error adding student:', error);
      toast.error('Failed to connect student');
    } finally {
      setAdding(false);
    }
  };

  const resetForm = () => {
    setUniqueCode('');
    setClassSection('');
    setRollNumber('');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-1">Connected Students</h2>
            <p className="text-sm text-slate-500">
              Manage student connections to sync attendance and marks
            </p>
          </div>
          <button
            onClick={() => {const panel=document.querySelector("details:has(.kinzo-family-records)") as HTMLDetailsElement;if(panel){panel.open=true;panel.scrollIntoView({block:"center"})}}}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition inline-flex items-center gap-2 shadow-lg shadow-indigo-600/20"
          >
            <UserPlus className="w-5 h-5" />
            Connect Student
          </button>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-4 border border-indigo-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-indigo-700">{students.length}</div>
                <div className="text-sm font-semibold text-indigo-600">Total Students</div>
              </div>
              <Users className="w-10 h-10 text-indigo-400" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-emerald-700">
                  {students.filter(s => s.class_section).length}
                </div>
                <div className="text-sm font-semibold text-emerald-600">With Class Info</div>
              </div>
              <BookOpen className="w-10 h-10 text-emerald-400" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-amber-700">
                  {students.filter(s => s.status === 'active').length}
                </div>
                <div className="text-sm font-semibold text-amber-600">Active</div>
              </div>
              <Users className="w-10 h-10 text-amber-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Students List */}
      {students.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-800 mb-2">No Students Connected Yet</h3>
          <p className="text-slate-500 mb-6">
            Start connecting students to enable real-time attendance and marks synchronization
          </p>
          <button
            onClick={() => {const panel=document.querySelector("details:has(.kinzo-family-records)") as HTMLDetailsElement;if(panel){panel.open=true;panel.scrollIntoView({block:"center"})}}}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition inline-flex items-center gap-2"
          >
            <UserPlus className="w-5 h-5" />
            Connect Your First Student
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Student</th>
                  <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Email</th>
                  <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Class</th>
                  <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Roll No.</th>
                  <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Status</th>
                  <th className="text-left p-4 text-xs font-bold text-slate-600 uppercase">Connected</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
                          {student.student_name.charAt(0).toUpperCase()}
                        </div>
                        <div className="font-bold text-slate-800">{student.student_name}</div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-slate-600">{student.student_email}</span>
                    </td>
                    <td className="p-4">
                      {student.class_section ? (
                        <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full">
                          {student.class_section}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Not set</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className="font-mono text-sm text-slate-600">
                        {student.roll_number || '-'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${
                        student.status === 'active' 
                          ? 'bg-emerald-50 text-emerald-700' 
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-xs text-slate-500">
                        {student.connected_at ? new Date(student.connected_at).toLocaleDateString() : "—"}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 z-[70] flex items-center justify-center p-4"
            onClick={() => !adding && setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <UserPlus className="w-6 h-6 text-indigo-600" />
                Connect New Student
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-bold text-slate-700 mb-2 block">
                    <Hash className="w-4 h-4 inline mr-1" />
                    Student Unique Code *
                  </label>
                  <input
                    type="text"
                    value={uniqueCode}
                    onChange={(e) => setUniqueCode(e.target.value.toUpperCase())}
                    placeholder="e.g. A1B2C3D4"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono uppercase tracking-wider"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Student can find this code in their profile section
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-2 block">
                      <BookOpen className="w-4 h-4 inline mr-1" />
                      Class/Section
                    </label>
                    <input
                      type="text"
                      value={classSection}
                      onChange={(e) => setClassSection(e.target.value)}
                      placeholder="10-A"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-bold text-slate-700 mb-2 block">
                      <Hash className="w-4 h-4 inline mr-1" />
                      Roll Number
                    </label>
                    <input
                      type="text"
                      value={rollNumber}
                      onChange={(e) => setRollNumber(e.target.value)}
                      placeholder="42"
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    resetForm();
                  }}
                  disabled={adding}
                  className="flex-1 px-4 py-3 border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddStudent}
                  disabled={adding || !uniqueCode}
                  className="flex-1 px-4 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                >
                  {adding ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      Connect Student
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

