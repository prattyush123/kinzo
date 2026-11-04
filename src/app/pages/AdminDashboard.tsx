import { useState, useEffect } from 'react';
import { Users, Calendar, FileText, Megaphone, ShieldAlert, BarChart3, Upload, MessageSquare, Menu, X, LogOut, Bell, Search, GraduationCap, Server, Plus, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { supabase } from '../utils/supabase/client';
import { AdminAttendanceManager } from '../components/AdminAttendanceManager';
import { AdminStudentConnector } from '../components/AdminStudentConnector';
import { AdminAssignmentsManager } from '../components/AdminAssignmentsManager';

interface AdminDashboardProps {
  onLogout: () => void;
  userName?: string | null;
  userId?: string | null;
  onNavigateToAnalytics?: () => void;
  onNavigateToPlugins?: () => void;
}

type AdminTab = 'overview' | 'students' | 'attendance' | 'results' | 'assignments' | 'communications' | 'insights';

export function AdminDashboard({ onLogout, userName, userId, onNavigateToAnalytics, onNavigateToPlugins }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Generate school ID and admin ID from user
  const adminId = userId || 'admin_demo';
  const schoolId = `school_${adminId}`;
  
  // App-wide admin state
  const [students, setStudents] = useState<any[]>([
    { id: 'STD-1042', name: 'David Smith', class: '10-A', contact: 'Sarah Smith', email: 'parent@example.com' },
    { id: 'STD-1043', name: 'Emma Johnson', class: '10-A', contact: 'Mark Johnson', email: 'mark@example.com' },
    { id: 'STD-1044', name: 'Michael Brown', class: '10-B', contact: 'Lucy Brown', email: 'lucy@example.com' },
    { id: 'STD-9001', name: 'Liam Neeson', class: '9-A', contact: 'Tom Neeson', email: 'tom@example.com' },
    { id: 'STD-9002', name: 'Olivia Pope', class: '9-A', contact: 'Jack Pope', email: 'jack@example.com' }
  ]);
  
  const [showServerModal, setShowServerModal] = useState(false);
  const [serverIds, setServerIds] = useState<string[]>(['STD-1042']);
  const [newServerId, setNewServerId] = useState('');

  // Modals for Quick Actions
  const [activeModal, setActiveModal] = useState<'none' | 'upload' | 'broadcast' | 'discipline' | 'smart-plan'>('none');

  useEffect(() => {
    const loaded = localStorage.getItem('kinzo_admin_servers');
    if (loaded) {
      setServerIds(JSON.parse(loaded));
    }
  }, []);

  const addServer = () => {
    if (!newServerId.trim()) return;
    if (serverIds.length >= 4) {
      toast.error('Maximum 4 servers (student IDs) can be connected at once.');
      return;
    }
    if (serverIds.includes(newServerId)) {
      toast.error('Server ID already connected.');
      return;
    }
    const updated = [...serverIds, newServerId];
    setServerIds(updated);
    localStorage.setItem('kinzo_admin_servers', JSON.stringify(updated));
    setNewServerId('');
    toast.success(`Connected to student server: ${newServerId}`);
  };

  const removeServer = (id: string) => {
    const updated = serverIds.filter(s => s !== id);
    setServerIds(updated);
    localStorage.setItem('kinzo_admin_servers', JSON.stringify(updated));
  };
  
  const menuItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: BarChart3 },
    { id: 'analytics', label: 'Platform Analytics', icon: BarChart3, isExternal: true, action: onNavigateToAnalytics },
    { id: 'plugins', label: 'Plugin Settings', icon: Server, isExternal: true, action: onNavigateToPlugins },
    { id: 'students', label: 'Student Database', icon: Users },
    { id: 'attendance', label: 'Attendance Entry', icon: Calendar },
    { id: 'results', label: 'Marks & Results', icon: FileText },
    { id: 'assignments', label: 'Assignments Hub', icon: FileText },
    { id: 'communications', label: 'Announcements', icon: Megaphone },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Toaster position="top-center" />
      
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        className={`fixed md:sticky top-0 left-0 h-screen w-72 bg-white border-r border-slate-200 z-50 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-800 text-lg">Kinzo ERP</h1>
              <p className="text-xs text-slate-500 font-medium">Admin Portal</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden p-2 text-slate-400 hover:bg-slate-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 ml-2">Main Menu</div>
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && !item.isExternal;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.isExternal && item.action) {
                    item.action();
                  } else {
                    setActiveTab(item.id as AdminTab);
                  }
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all ${
                  isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden h-screen">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full">
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-bold text-slate-800 capitalize hidden sm:block">
              {activeTab.replace('-', ' ')}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowServerModal(true)}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-full text-sm font-bold text-slate-700 transition"
            >
              <Server className="w-4 h-4 text-indigo-500" />
              Connected Servers ({serverIds.length}/4)
            </button>
            <div className="hidden md:flex relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Search students, classes..." className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm font-medium focus:ring-2 focus:ring-indigo-500 w-64" />
            </div>
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-9 h-9 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold border border-indigo-200">
              {userName ? userName.charAt(0).toUpperCase() : 'A'}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'overview' && <AdminOverview onAction={setActiveModal} />}
            {activeTab === 'students' && <AdminStudentConnector adminId={adminId} schoolId={schoolId} />}
            {activeTab === 'attendance' && <AdminAttendanceManager adminId={adminId} schoolId={schoolId} />}
            {activeTab === 'results' && <AdminResults students={students} isModal={false} />}
            {activeTab === 'assignments' && <AdminAssignmentsManager students={students} />}
            {activeTab === 'communications' && <AdminCommunications />}
            {activeTab === 'insights' && <AdminInsights onAction={setActiveModal} />}
          </div>
        </div>
      </main>

      {/* Connectivity Modal */}
      <AnimatePresence>
        {showServerModal && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 z-[60] flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg flex items-center gap-2 text-slate-800">
                  <Server className="w-5 h-5 text-indigo-500" /> Student Servers Connect
                </h3>
                <button onClick={() => setShowServerModal(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5"/></button>
              </div>
              <div className="mb-4">
                <p className="text-sm text-slate-500 mb-4">You can connect to up to 4 different student IDs to simulate multiple student servers synchronizing to this admin dashboard.</p>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={newServerId} 
                    onChange={e => setNewServerId(e.target.value)}
                    placeholder="Enter Student ID (e.g. STD-1045)"
                    className="flex-1 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                  <button onClick={addServer} className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-indigo-700 transition">Add</button>
                </div>
              </div>
              <div className="space-y-2">
                {serverIds.map(id => (
                  <div key={id} className="flex justify-between items-center bg-slate-50 border border-slate-100 p-3 rounded-xl">
                    <span className="font-bold text-slate-700 flex items-center gap-2"><div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div> {id}</span>
                    <button onClick={() => removeServer(id)} className="text-rose-500 hover:bg-rose-50 px-3 py-1 rounded-lg text-sm font-bold transition">Disconnect</button>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Action Modals */}
      <AnimatePresence>
        {activeModal === 'upload' && (
          <ModalWrapper title="Bulk Upload Results" onClose={() => setActiveModal('none')}>
            <AdminResults students={students} isModal={true} />
          </ModalWrapper>
        )}
        {activeModal === 'broadcast' && (
          <ModalWrapper title="Broadcast Alert" onClose={() => setActiveModal('none')}>
            <AdminCommunications isModal={true} />
          </ModalWrapper>
        )}
        {activeModal === 'discipline' && (
          <ModalWrapper title="File Discipline Report" onClose={() => setActiveModal('none')}>
            <DisciplineReportForm students={students} onClose={() => setActiveModal('none')} />
          </ModalWrapper>
        )}
        {activeModal === 'smart-plan' && (
          <ModalWrapper title="Generate Smart Study Plan" onClose={() => setActiveModal('none')}>
            <GenerateSmartPlan students={students} onClose={() => setActiveModal('none')} />
          </ModalWrapper>
        )}
      </AnimatePresence>
    </div>
  );
}

function ModalWrapper({ title, onClose, children }: { title: string, onClose: () => void, children: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/60 z-[60] flex items-center justify-center p-4 overflow-y-auto"
    >
      <motion.div 
        initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: 20 }}
        className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl relative my-8"
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition z-10"><X className="w-5 h-5"/></button>
        <div className="p-2">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function DisciplineReportForm({ students, onClose }: { students: any[], onClose: () => void }) {
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [incidentType, setIncidentType] = useState('Behavioral');
  const [desc, setDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if(!desc) {
      toast.error('Description is required'); return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'get', key: `erp_discipline_${studentId}` })
      });
      const data = await res.json();
      const existing = data.value && Array.isArray(data.value) ? data.value : [];
      
      const newReport = { id: `disc-${Date.now()}`, type: incidentType, description: desc, date: new Date().toISOString().split('T')[0] };
      
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'set', key: `erp_discipline_${studentId}`, value: [newReport, ...existing] })
      });
      
      // Also broadcast alert to parent
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/notifications/push`, {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ 
          childId: studentId,
          notification: {
            type: 'warning', title: 'New Discipline Report', desc: `${incidentType} issue logged. Please check ERP.`, iconName: 'ShieldAlert', color: 'text-rose-500', bg: 'bg-rose-50'
          }
        })
      });

      toast.success('Discipline report securely filed to Parent & Child ERP.');
      onClose();
    } catch(e) { toast.error('Failed to file report'); }
    finally { setIsSubmitting(false); }
  };

  return (
    <div className="p-6">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2"><ShieldAlert className="text-rose-500"/> File Discipline Report</h3>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-bold text-slate-700 block mb-1">Student</label>
          <select value={studentId} onChange={e => setStudentId(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-rose-500 outline-none">
            {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.id})</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-bold text-slate-700 block mb-1">Incident Type</label>
          <select value={incidentType} onChange={e => setIncidentType(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-rose-500 outline-none">
            <option>Behavioral</option><option>Academic Integrity</option><option>Attendance</option><option>Other</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-bold text-slate-700 block mb-1">Description</label>
          <textarea rows={4} value={desc} onChange={e => setDesc(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-rose-500 outline-none resize-none" placeholder="Provide details of the incident..."></textarea>
        </div>
        <button onClick={handleSubmit} disabled={isSubmitting} className="w-full bg-rose-600 text-white font-bold py-3 rounded-xl hover:bg-rose-700 transition">
          {isSubmitting ? 'Filing Report...' : 'File Official Report'}
        </button>
      </div>
    </div>
  );
}

function GenerateSmartPlan({ students, onClose }: { students: any[], onClose: () => void }) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);

  const handleGenerate = () => {
    if(selectedIds.size === 0) { toast.error('Select at least one student'); return; }
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedPlan({
        title: "AI Optimized 2-Week Sprint",
        focus: "Physics & Mathematics Gap Remediation",
        schedule: [
          { day: "Mon", task: "Physics: Kinematics Recap & Quiz" },
          { day: "Tue", task: "Math: Algebra Problem Set" },
          { day: "Wed", task: "Physics: Dynamics Video + Notes" },
        ]
      });
      setIsGenerating(false);
      toast.success('AI Plan generated beautifully!');
    }, 2500);
  };

  const handleDispatch = async () => {
    setIsGenerating(true);
    try {
      for (const id of Array.from(selectedIds)) {
        await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
          body: JSON.stringify({ action: 'set', key: `erp_smart_plan_${id}`, value: generatedPlan })
        });
      }
      toast.success('Smart Plans successfully dispatched to Student AI portals!');
      onClose();
    } catch(e) { toast.error('Dispatch failed'); }
    finally { setIsGenerating(false); }
  };

  return (
    <div className="p-6 min-h-[400px]">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2"><Search className="text-indigo-500"/> Generate AI Smart Study Plan</h3>
      
      {!generatedPlan && !isGenerating && (
        <>
          <p className="text-sm text-slate-500 mb-4">Select students to analyze their ERP performance data and generate a highly personalized study schedule.</p>
          <div className="max-h-60 overflow-y-auto border border-slate-200 rounded-xl mb-6">
            {students.map(s => (
              <label key={s.id} className="flex items-center gap-3 p-3 hover:bg-slate-50 border-b border-slate-100 last:border-0 cursor-pointer">
                <input type="checkbox" checked={selectedIds.has(s.id)} onChange={(e) => {
                  const newSet = new Set(selectedIds);
                  if (e.target.checked) newSet.add(s.id); else newSet.delete(s.id);
                  setSelectedIds(newSet);
                }} className="rounded text-indigo-600 focus:ring-indigo-500" />
                <span className="font-bold text-slate-800">{s.name} <span className="text-slate-400 text-xs ml-2">({s.class})</span></span>
              </label>
            ))}
          </div>
          <button onClick={handleGenerate} className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition shadow-md">
            Analyze Data & Generate Plan
          </button>
        </>
      )}

      {isGenerating && !generatedPlan && (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
          <h4 className="font-bold text-slate-800 text-lg">AI is analyzing ERP data...</h4>
          <p className="text-sm text-slate-500">Cross-referencing attendance, past marks, and behavior reports.</p>
        </div>
      )}

      {generatedPlan && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <h4 className="font-black text-2xl mb-1">{generatedPlan.title}</h4>
            <p className="text-indigo-100 font-medium flex items-center gap-2 mb-6"><BarChart3 className="w-4 h-4"/> Target: {generatedPlan.focus}</p>
            
            <div className="space-y-3">
              {generatedPlan.schedule.map((item: any, idx: number) => (
                <div key={idx} className="bg-white/20 backdrop-blur-md rounded-xl p-3 flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold">{item.day}</div>
                  <div className="font-semibold">{item.task}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex gap-4">
            <button onClick={() => setGeneratedPlan(null)} className="flex-1 bg-slate-100 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-200 transition">Regenerate</button>
            <button onClick={handleDispatch} disabled={isGenerating} className="flex-[2] bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition shadow-md">
              {isGenerating ? 'Dispatching...' : 'Dispatch to Student ERP Portals'}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Sub-components for each tab
function AdminOverview({ onAction }: { onAction: (action: any) => void }) {
  const [selectedGrade, setSelectedGrade] = useState('Grade 10');
  
  const performanceData: any = {
    'Grade 10': [60, 80, 40, 90, 75, 85, 65],
    'Grade 9': [55, 75, 50, 85, 70, 80, 60],
    'Grade 8': [65, 85, 60, 95, 80, 90, 75]
  };

  const currentData = performanceData[selectedGrade] || performanceData['Grade 10'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Students', value: '1,248', trend: '+12 this week', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Average Attendance', value: '94.2%', trend: '+2.1% from last month', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Pending Assignments', value: '45', trend: 'Needs review', color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Active SOS Alerts', value: '0', trend: 'All clear', color: 'text-rose-600', bg: 'bg-rose-50' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
            <span className="text-slate-500 font-semibold text-sm">{stat.label}</span>
            <span className="text-3xl font-black text-slate-800 mt-2">{stat.value}</span>
            <span className={`text-xs font-bold mt-2 ${stat.color}`}>{stat.trend}</span>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 text-lg">Predictive Performance AI (School Level)</h3>
            <select value={selectedGrade} onChange={e => setSelectedGrade(e.target.value)} className="text-sm border-slate-200 rounded-lg text-slate-600 font-medium">
              <option>Grade 10</option>
              <option>Grade 9</option>
              <option>Grade 8</option>
            </select>
          </div>
          <div className="h-64 flex items-end gap-2 pb-6 border-b border-slate-100">
            {currentData.map((h: number, i: number) => (
              <div key={i} className="flex-1 flex flex-col justify-end group">
                <div 
                  className="w-full bg-indigo-100 group-hover:bg-indigo-500 rounded-t-sm transition-all relative"
                  style={{ height: `${h}%` }}
                >
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {h}%
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 text-xs font-bold text-slate-400 px-2">
            <span>Unit 1</span><span>Unit 2</span><span>Term 1</span><span>Term 2</span><span>Finals (Pred)</span>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-slate-800 text-lg mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button onClick={() => onAction('upload')} className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors text-left group">
              <div className="flex items-center gap-3">
                <Upload className="w-5 h-5 text-indigo-500" />
                <span className="font-semibold text-slate-700 text-sm">Bulk Upload Results</span>
              </div>
            </button>
            <button onClick={() => onAction('broadcast')} className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors text-left group">
              <div className="flex items-center gap-3">
                <Megaphone className="w-5 h-5 text-amber-500" />
                <span className="font-semibold text-slate-700 text-sm">Broadcast Emergency Alert</span>
              </div>
            </button>
            <button onClick={() => onAction('discipline')} className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors text-left group">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                <span className="font-semibold text-slate-700 text-sm">Discipline Report Entry</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminStudents({ students, setStudents, onAction }: { students: any[], setStudents: any, onAction: (action: any) => void }) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isLinking, setIsLinking] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [parentEmail, setParentEmail] = useState('');
  const [filterClass, setFilterClass] = useState('All Classes');
  
  const [newStudent, setNewStudent] = useState({ name: '', id: `STD-${Math.floor(Math.random()*9000)+1000}`, class: '10-A', contact: '', email: '' });

  const filteredStudents = filterClass === 'All Classes' ? students : students.filter(s => s.class === filterClass);

  const toggleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedIds(newSet);
  };

  const handleLink = async () => {
    if (selectedIds.size === 0 || !parentEmail) {
      toast.error('Select students and provide a parent email.');
      return;
    }
    
    setIsLinking(true);
    try {
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'set', key: `admin_link_${parentEmail}`, value: Array.from(selectedIds) })
      });
      
      toast.success(`Successfully linked ${selectedIds.size} student(s) to ${parentEmail}`);
      setParentEmail('');
      setSelectedIds(new Set());
      setIsLinking(false);
    } catch (e) {
      toast.error('Error linking students');
      setIsLinking(false);
    }
  };

  const handleAddStudent = () => {
    if(!newStudent.name || !newStudent.id) return toast.error('Name and ID required');
    setStudents([...students, newStudent]);
    toast.success('Student added successfully');
    setIsAdding(false);
    setNewStudent({ name: '', id: `STD-${Math.floor(Math.random()*9000)+1000}`, class: '10-A', contact: '', email: '' });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Student Database</h3>
          <p className="text-sm text-slate-500 font-medium">Manage and filter student profiles</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full sm:w-auto">
          {selectedIds.size > 0 && (
            <>
              <button 
                onClick={() => setIsLinking(true)}
                className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-4 py-2 rounded-lg font-bold text-sm transition-colors"
              >
                Link Parent ({selectedIds.size})
              </button>
              <button 
                onClick={() => onAction('smart-plan')}
                className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-4 py-2 rounded-lg font-bold text-sm transition-colors flex items-center gap-2"
              >
                <Search className="w-4 h-4"/> AI Plan ({selectedIds.size})
              </button>
            </>
          )}
          <select value={filterClass} onChange={e => setFilterClass(e.target.value)} className="border border-slate-200 rounded-lg text-sm font-medium text-slate-600 px-3 py-2 flex-1 sm:flex-none outline-none">
            <option>All Classes</option>
            <option>10-A</option>
            <option>10-B</option>
            <option>9-A</option>
            <option>9-B</option>
          </select>
          <button onClick={() => setIsAdding(!isAdding)} className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors flex items-center gap-2 shadow-md">
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="bg-slate-50 border-b border-slate-100 p-6 overflow-hidden">
            <h4 className="font-bold text-slate-800 mb-4">Add New Student</h4>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
              <input type="text" placeholder="Full Name" value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} className="col-span-2 md:col-span-1 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 outline-none"/>
              <input type="text" placeholder="Student ID" value={newStudent.id} onChange={e => setNewStudent({...newStudent, id: e.target.value})} className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 outline-none"/>
              <select value={newStudent.class} onChange={e => setNewStudent({...newStudent, class: e.target.value})} className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 outline-none">
                <option>10-A</option><option>10-B</option><option>9-A</option><option>9-B</option>
              </select>
              <input type="text" placeholder="Parent Contact" value={newStudent.contact} onChange={e => setNewStudent({...newStudent, contact: e.target.value})} className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 outline-none"/>
              <input type="email" placeholder="Parent Email" value={newStudent.email} onChange={e => setNewStudent({...newStudent, email: e.target.value})} className="border border-slate-200 rounded-xl px-4 py-2 text-sm focus:ring-2 outline-none"/>
            </div>
            <div className="flex gap-2">
              <button onClick={handleAddStudent} className="bg-indigo-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-indigo-700 transition">Save Student</button>
              <button onClick={() => setIsAdding(false)} className="bg-white border border-slate-200 text-slate-600 font-bold px-4 py-2 rounded-lg hover:bg-slate-50 transition">Cancel</button>
            </div>
          </motion.div>
        )}

        {isLinking && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="bg-indigo-50/50 border-b border-indigo-100 p-6 overflow-hidden">
            <h4 className="font-bold text-indigo-900 mb-2">Link Students to Parent</h4>
            <p className="text-sm text-indigo-700 mb-4">You are linking {selectedIds.size} student(s) to a parent account. Enter the parent's Kinzo registered email.</p>
            <div className="flex gap-3 max-w-md">
              <input type="email" value={parentEmail} onChange={(e) => setParentEmail(e.target.value)} placeholder="parent@example.com" className="flex-1 border border-indigo-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"/>
              <button onClick={handleLink} className="bg-indigo-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-indigo-700 transition">Confirm Link</button>
              <button onClick={() => setIsLinking(false)} className="bg-white border border-slate-200 text-slate-600 font-bold px-4 py-2 rounded-lg hover:bg-slate-50 transition">Cancel</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold text-xs">
            <tr>
              <th className="px-6 py-4 w-10">
                <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" onChange={(e) => { if (e.target.checked) setSelectedIds(new Set(filteredStudents.map(s => s.id))); else setSelectedIds(new Set()); }} checked={selectedIds.size === filteredStudents.length && filteredStudents.length > 0} />
              </th>
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4">ID / Roll No.</th>
              <th className="px-6 py-4">Class</th>
              <th className="px-6 py-4">Parent Contact</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
            {filteredStudents.map((s, i) => (
              <tr key={i} className={`transition-colors ${selectedIds.has(s.id) ? 'bg-indigo-50/30' : 'hover:bg-slate-50'}`}>
                <td className="px-6 py-4">
                  <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" checked={selectedIds.has(s.id)} onChange={() => toggleSelect(s.id)} />
                </td>
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">{s.name.charAt(0)}</div>
                  <span className="font-bold text-slate-800">{s.name}</span>
                </td>
                <td className="px-6 py-4 text-slate-500">{s.id}</td>
                <td className="px-6 py-4"><span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md font-bold text-xs">{s.class}</span></td>
                <td className="px-6 py-4 text-slate-500">
                  <div>{s.contact}</div>
                  <div className="text-xs text-slate-400">{s.email}</div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-indigo-600 hover:text-indigo-800 font-bold px-3 py-1">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminAttendance({ students }: { students: any[] }) {
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | 'late'>>({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleStatus = (id: string, status: 'present' | 'absent' | 'late') => {
    setAttendance(prev => ({ ...prev, [id]: status }));
  };

  const handleSave = async () => {
    try {
      // Create new attendance records
      const newRecords = Object.entries(attendance).map(([studentId, status]) => ({
        id: `att-${studentId}-${date}`,
        studentId,
        date,
        status: status === 'late' ? 'present' : status, // Simplified for ERP
        remarks: status === 'late' ? 'Arrived late' : ''
      }));

      // Fetch existing
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'get', key: 'erp_attendance' })
      });
      const data = await res.json();
      const existing = data.value && Array.isArray(data.value) ? data.value : [];
      
      // Merge
      const merged = [...newRecords, ...existing.filter((e: any) => !newRecords.find(n => n.id === e.id))];

      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'set', key: 'erp_attendance', value: merged })
      });

      // Send push notification
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/notifications/push`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({
          childId: "ALL",
          notification: {
            type: 'system',
            title: 'Attendance Updated',
            desc: `Attendance has been marked for ${date}`,
            iconName: 'Calendar',
            color: 'text-indigo-500',
            bg: 'bg-indigo-50'
          }
        })
      });

      toast.success('Attendance saved and synced to Parent/Child devices in real-time!');
    } catch (e) {
      toast.error('Failed to save attendance');
      console.log("Attendance save failed");
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden p-6">
       <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Daily Attendance</h3>
          <p className="text-sm text-slate-500 font-medium">Date: {new Date(date).toLocaleDateString()}</p>
        </div>
        <div className="flex gap-3">
          <input 
            type="date" 
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border border-slate-200 rounded-lg text-sm font-medium text-slate-600 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500" 
          />
          <select className="border border-slate-200 rounded-lg text-sm font-medium text-slate-600 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500">
            <option>Grade 10-A</option>
            <option>Grade 10-B</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {students.map((student, i) => {
          const status = attendance[student.id];
          return (
            <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:shadow-sm transition-all">
              <div>
                <span className="font-bold text-slate-800 block">{student.name}</span>
                <span className="text-xs text-slate-500 font-bold">{student.id}</span>
              </div>
              <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
                <button 
                  onClick={() => handleStatus(student.id, 'present')}
                  className={`px-4 py-1.5 rounded-md text-sm font-bold shadow-sm transition-colors ${status === 'present' ? 'bg-white text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
                >Present</button>
                <button 
                  onClick={() => handleStatus(student.id, 'absent')}
                  className={`px-4 py-1.5 rounded-md text-sm font-bold shadow-sm transition-colors ${status === 'absent' ? 'bg-white text-rose-600' : 'text-slate-500 hover:text-slate-700'}`}
                >Absent</button>
                <button 
                  onClick={() => handleStatus(student.id, 'late')}
                  className={`px-4 py-1.5 rounded-md text-sm font-bold shadow-sm transition-colors ${status === 'late' ? 'bg-white text-amber-600' : 'text-slate-500 hover:text-slate-700'}`}
                >Late</button>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 flex justify-end">
        <button 
          onClick={handleSave}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-md transition-colors"
        >
          Save & Notify Parents
        </button>
      </div>
    </div>
  );
}

function AdminResults({ students, isModal }: { students: any[], isModal?: boolean }) {
  const [isUploading, setIsUploading] = useState(false);
  const [entryMode, setEntryMode] = useState<'upload' | 'manual'>('upload');
  
  // Advanced Manual Entry State
  const [examType, setExamType] = useState('unit-test-1');
  const [subject, setSubject] = useState('Mathematics');
  const [marks, setMarks] = useState<Record<string, string>>({});
  
  const handleManualSave = async () => {
    try {
      const newResults = Object.entries(marks).map(([studentId, scoreStr]) => {
        const score = parseFloat(scoreStr);
        if (isNaN(score)) return null;
        return {
          id: `ac-${subject}-${examType}-${Date.now()}-${studentId}`,
          studentId,
          subject,
          assessmentType: examType,
          score,
          maxScore: 100,
          date: new Date().toISOString().split('T')[0]
        };
      }).filter(Boolean);

      if (newResults.length === 0) {
        toast.error('Please enter valid marks for at least one student.');
        return;
      }

      // Fetch existing
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'get', key: 'erp_academics' })
      });
      const data = await res.json();
      const existing = data.value && Array.isArray(data.value) ? data.value : [];
      
      const merged = [...newResults, ...existing];

      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'set', key: 'erp_academics', value: merged })
      });
      
      toast.success('Marks saved and synchronized across all dashboards!');
      setMarks({}); // Clear fields
    } catch (err) {
      toast.error('Error saving manual results');
    }
  };
  
  const handleUpload = () => {
    // Create a hidden file input to trigger OS dialog
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.onchange = async (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      
      setIsUploading(true);
      
      // Simulate file reading and parsing
      setTimeout(async () => {
        try {
          // Generate some mock results mimicking CSV parse
          const parsedResults = [
            {
              id: `ac-Mathematics-final-${Date.now()}`,
              studentId: 'STD-1042',
              subject: 'Mathematics',
              assessmentType: 'final',
              score: 95,
              maxScore: 100,
              date: new Date().toISOString().split('T')[0]
            },
            {
              id: `ac-Science-final-${Date.now()}`,
              studentId: 'STD-1042',
              subject: 'Science',
              assessmentType: 'final',
              score: 88,
              maxScore: 100,
              date: new Date().toISOString().split('T')[0]
            }
          ];

          // Fetch existing
          const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
            body: JSON.stringify({ action: 'get', key: 'erp_academics' })
          });
          const data = await res.json();
          const existing = data.value && Array.isArray(data.value) ? data.value : [];
          
          const merged = [...parsedResults, ...existing];

          await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
            body: JSON.stringify({ action: 'set', key: 'erp_academics', value: merged })
          });
          
          toast.success('Results parsed and published to student dashboards!');
        } catch (err) {
          toast.error('Error publishing results');
        } finally {
          setIsUploading(false);
        }
      }, 1500);
    };
    input.click();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">Academic Grading System</h3>
          <p className="text-sm text-slate-500 font-medium">Input student performance data directly to the Parent and Child ERP dashboards.</p>
        </div>
        <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
          <button 
            onClick={() => setEntryMode('upload')}
            className={`px-4 py-2 rounded-md text-sm font-bold shadow-sm transition-colors ${entryMode === 'upload' ? 'bg-white text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >Bulk CSV Upload</button>
          <button 
            onClick={() => setEntryMode('manual')}
            className={`px-4 py-2 rounded-md text-sm font-bold shadow-sm transition-colors ${entryMode === 'manual' ? 'bg-white text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >Manual Entry</button>
        </div>
      </div>

      {entryMode === 'upload' ? (
        <div 
          onClick={handleUpload}
          className={`border-2 border-dashed ${isUploading ? 'border-indigo-400 bg-indigo-50/50' : 'border-slate-200 bg-slate-50'} rounded-2xl p-12 flex flex-col items-center justify-center text-center hover:bg-slate-100 transition-colors cursor-pointer group`}
        >
          {isUploading ? (
            <>
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-16 h-16 rounded-full flex items-center justify-center shadow-sm border border-indigo-200 mb-4 bg-white text-indigo-500">
                <Upload className="w-8 h-8 opacity-50" />
              </motion.div>
              <h4 className="font-bold text-indigo-800">Processing File...</h4>
              <p className="text-sm text-indigo-600 mt-1">Extracting and saving results to ERP system</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-200 mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-indigo-500" />
              </div>
              <h4 className="font-bold text-slate-800">Click or Drag & Drop CSV File Here</h4>
              <p className="text-sm text-slate-500 mt-1 max-w-sm">Ensure your CSV format matches: StudentID, Subject, Marks, Total, Grade. This will instantly sync with the Kinzo ecosystem.</p>
              <button className="mt-6 border border-slate-300 bg-white text-slate-700 font-bold px-6 py-2 rounded-xl shadow-sm hover:border-slate-400 pointer-events-none">
                Browse Files
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-bold text-slate-700 block mb-1.5">Exam Category</label>
              <select 
                value={examType}
                onChange={e => setExamType(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="unit-test-1">Unit Test 1</option>
                <option value="unit-test-2">Unit Test 2</option>
                <option value="term-1">Mid-Term (Term 1)</option>
                <option value="term-2">Term 2</option>
                <option value="final">Final Exams</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-bold text-slate-700 block mb-1.5">Subject</label>
              <select 
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="Social Science">Social Science</option>
                <option value="Computer Science">Computer Science</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-bold text-slate-700 block mb-1.5">Class</label>
              <select className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none">
                <option>Grade 10-A</option>
                <option>Grade 10-B</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-bold text-slate-700 block mb-1.5">Max Score</label>
              <input type="number" value="100" readOnly className="w-full border border-slate-200 bg-slate-50 rounded-xl p-3 text-sm font-medium text-slate-500 outline-none" />
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold text-xs">
                <tr>
                  <th className="px-6 py-4">Student Name</th>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Marks Obtained (out of 100)</th>
                  <th className="px-6 py-4">Grade Preview</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {students.map((s, i) => {
                  const val = parseFloat(marks[s.id] || '0');
                  let grade = '-';
                  if (marks[s.id]) {
                    if (val >= 90) grade = 'A+';
                    else if (val >= 80) grade = 'A';
                    else if (val >= 70) grade = 'B';
                    else if (val >= 60) grade = 'C';
                    else if (val >= 50) grade = 'D';
                    else grade = 'F';
                  }

                  return (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-bold text-slate-800">{s.name}</td>
                      <td className="px-6 py-4 text-slate-500">{s.id}</td>
                      <td className="px-6 py-4">
                        <input 
                          type="number" 
                          min="0" max="100"
                          value={marks[s.id] || ''}
                          onChange={e => setMarks(prev => ({ ...prev, [s.id]: e.target.value }))}
                          placeholder="e.g. 85"
                          className="border border-slate-200 rounded-lg px-3 py-1.5 w-24 text-center focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded font-bold text-xs ${
                          grade === 'A+' || grade === 'A' ? 'bg-emerald-100 text-emerald-700' :
                          grade === 'B' || grade === 'C' ? 'bg-blue-100 text-blue-700' :
                          grade === 'F' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-500'
                        }`}>{grade}</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          
          <div className="flex justify-end pt-4">
            <button 
              onClick={handleManualSave}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-xl shadow-md transition-colors"
            >
              Submit Results to ERP
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function AdminInsights({ onAction }: { onAction: (action: any) => void }) {
  const [selectedGrade, setSelectedGrade] = useState('All Classes');

  const gradeData: any = {
    'All Classes': { avg: '84%', trend: '+2.4%', weakSub: 'Physics', risk: 12, riskData: [{s: 'Physics', r: 85, c: 'bg-rose-500'}, {s: 'Mathematics', r: 65, c: 'bg-amber-500'}, {s: 'History', r: 45, c: 'bg-blue-500'}] },
    'Grade 10': { avg: '81%', trend: '-1.2%', weakSub: 'Chemistry', risk: 8, riskData: [{s: 'Chemistry', r: 88, c: 'bg-rose-500'}, {s: 'Physics', r: 72, c: 'bg-amber-500'}, {s: 'English', r: 35, c: 'bg-emerald-500'}] },
    'Grade 9': { avg: '87%', trend: '+4.5%', weakSub: 'History', risk: 4, riskData: [{s: 'History', r: 75, c: 'bg-rose-500'}, {s: 'Geography', r: 60, c: 'bg-amber-500'}, {s: 'Mathematics', r: 25, c: 'bg-emerald-500'}] }
  };

  const curr = gradeData[selectedGrade] || gradeData['All Classes'];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800">Predictive Performance AI (School Level)</h3>
          <select value={selectedGrade} onChange={e => setSelectedGrade(e.target.value)} className="border border-slate-200 rounded-lg text-sm font-medium text-slate-600 px-3 py-2 outline-none">
            <option>All Classes</option>
            <option>Grade 10</option>
            <option>Grade 9</option>
          </select>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="border border-slate-100 bg-slate-50 rounded-xl p-5">
            <div className="text-sm font-bold text-slate-500 mb-1">Predicted School Average</div>
            <div className="text-3xl font-black text-indigo-600 mb-2">{curr.avg}</div>
            <div className={`text-xs font-medium flex items-center gap-1 ${curr.trend.startsWith('+') ? 'text-emerald-600' : 'text-rose-600'}`}>
              <BarChart3 className="w-3 h-3" /> {curr.trend} vs last term
            </div>
          </div>
          <div className="border border-slate-100 bg-slate-50 rounded-xl p-5">
            <div className="text-sm font-bold text-slate-500 mb-1">At-Risk Students</div>
            <div className="text-3xl font-black text-rose-600 mb-2">{curr.risk}</div>
            <div className="text-xs font-medium text-rose-600 flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" /> Requires immediate intervention
            </div>
          </div>
          <div className="border border-slate-100 bg-slate-50 rounded-xl p-5">
            <div className="text-sm font-bold text-slate-500 mb-1">Top Weak Subject</div>
            <div className="text-3xl font-black text-amber-600 mb-2">{curr.weakSub}</div>
            <div className="text-xs font-medium text-amber-600 flex items-center gap-1">
              Based on mid-term trends
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Subject Wise Weakness Map</h3>
          <div className="space-y-4">
            {curr.riskData.map((item: any) => (
              <div key={item.s}>
                <div className="flex justify-between text-sm font-bold mb-1">
                  <span className="text-slate-700">{item.s}</span>
                  <span className="text-slate-500">{item.r}% Risk Factor</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.r}%` }}
                    className={`h-full ${item.c}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex flex-col justify-center text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-indigo-600" />
          </div>
          <h4 className="font-bold text-slate-800 text-lg mb-2">Generate Smart Study Plan</h4>
          <p className="text-sm text-slate-500 mb-6 px-4">Use Kinzo AI to automatically generate personalized revision schedules for all at-risk students based on ERP data.</p>
          <button onClick={() => onAction('smart-plan')} className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-indigo-700 transition mx-auto shadow-md">
            Dispatch AI Study Plans
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminCommunications({ isModal }: { isModal?: boolean }) {
  const [recipient, setRecipient] = useState('All Parents');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  
  const [recentBroadcasts, setRecentBroadcasts] = useState([
    { title: 'School Closed Tomorrow', time: '2 hours ago', target: 'All' },
    { title: 'Mid-term Results Published', time: 'Yesterday', target: 'Parents' },
    { title: 'Science Project Guidelines', time: 'Oct 20', target: 'Grade 10' }
  ]);

  const handleSend = async () => {
    if (!subject || !message) {
      toast.error('Subject and message cannot be empty');
      return;
    }
    
    setIsSending(true);
    try {
      // Broadcast via Edge function
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/notifications/push`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ 
          childId: "ALL", // Broadcast to all
          notification: {
            type: 'system',
            title: subject,
            desc: message,
            iconName: 'Megaphone',
            color: 'text-amber-500',
            bg: 'bg-amber-50'
          }
        })
      });
      
      // Update ERP Announcements
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'get', key: 'erp_announcements' })
      });
      const data = await res.json();
      const existing = data.value && Array.isArray(data.value) ? data.value : [];
      
      const newAnn = {
        id: `ann-${Date.now()}`,
        title: subject,
        description: message,
        date: new Date().toISOString().split('T')[0],
        type: 'event'
      };
      
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'set', key: 'erp_announcements', value: [newAnn, ...existing] })
      });

      setRecentBroadcasts(prev => [{ title: subject, time: 'Just now', target: recipient }, ...prev]);
      toast.success('Broadcast pushed to Parent and Child feeds immediately.');
      setSubject('');
      setMessage('');
    } catch (e) {
      toast.error('Failed to broadcast');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-indigo-500" /> New Broadcast
        </h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-bold text-slate-700 block mb-1.5">Recipient Group</label>
            <select 
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option>All Parents</option>
              <option>Grade 10 Parents</option>
              <option>All Students</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-bold text-slate-700 block mb-1.5">Subject</label>
            <input 
              type="text" 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Science Fair Tomorrow" 
              className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none" 
            />
          </div>
          <div>
            <label className="text-sm font-bold text-slate-700 block mb-1.5">Message</label>
            <textarea 
              rows={4} 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your announcement..." 
              className="w-full border border-slate-200 rounded-xl p-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
            ></textarea>
          </div>
          <button 
            onClick={handleSend}
            disabled={isSending}
            className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition shadow-md disabled:opacity-50"
          >
            {isSending ? 'Sending...' : 'Send Announcement Now'}
          </button>
        </div>
      </div>
      
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Broadcasts</h3>
        <div className="space-y-4">
          {recentBroadcasts.map((msg, i) => (
            <div key={i} className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-slate-800 text-sm">{msg.title}</h4>
                <span className="text-[10px] font-bold text-slate-400 uppercase">{msg.time}</span>
              </div>
              <span className="inline-block px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-[10px] font-bold">
                Target: {msg.target}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}