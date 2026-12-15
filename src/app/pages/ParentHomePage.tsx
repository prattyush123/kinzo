import {useStudent} from "../components/useStudent";
import {familyRooms,schoolNotifications} from "../../auth/family";
import { accountStore } from "../../auth/account";
import { useState, useEffect } from 'react';
import { MapPin, BookOpen, Smartphone, Activity, Bell, TrendingUp, TrendingDown, ChevronRight, AlertCircle, Loader2, Calendar, FileText, CheckCircle, Navigation, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';
import { ParentBottomNavbar } from '../components/ParentBottomNavbar';
import {usePublishedMarks} from "../components/usePublishedMarks";
import {localDate,monthSummary} from "../data/academic.mjs";
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Progress } from '../components/ui/progress';

interface ParentHomePageProps {
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  userName?: string | null;
  onNavigateToLocation?: () => void;
  onNavigateToReportCard?: () => void;
}

export function ParentHomePage({ onTabChange, onLogout, userName, onNavigateToLocation, onNavigateToReportCard }: ParentHomePageProps) {
  const rooms=familyRooms();
  const [selected,select]=useStudent();
  const student=rooms.find(r=>r.room===selected)||rooms[0];
  const childName=student?.name||"Connect a child";

  const {rows,marks,error,loading}=usePublishedMarks(student?.room);
  const childGrade=student?(rows.find(r=>r.category==="Enrolment")?.details||"Linked student"):"Open ERP to get started";
  const attendance=monthSummary(rows,localDate().slice(0,7));

  const [unreadCount,setUnreadCount]=useState(0);
  useEffect(()=>{let live=true;const refresh=async()=>{try{const items=await schoolNotifications();if(live)setUnreadCount(items.filter(n=>n.id>Number(accountStore.getItem("notifications-read-to")||0)).length)}catch{}};
    refresh();const timer=setInterval(refresh,4000);return()=>{live=false;clearInterval(timer)}},[]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pb-24 font-sans">
      <div className="max-w-lg mx-auto">
        {/* Header Section */}
        <div className="bg-white/60 backdrop-blur-xl sticky top-0 z-30 px-6 py-4 flex justify-between items-center shadow-sm border-b border-gray-100">
          <div>
            <h1 className="text-xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-emerald-600">Kinzo Parent</h1>
            <p className="text-sm text-gray-500 font-medium">Welcome, {userName || "Parent"}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onTabChange('parent-emergency')}
              className="bg-red-50 text-red-600 p-2 rounded-full hover:bg-red-100 transition shadow-sm border border-red-100 relative"
            >
              <AlertCircle className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
            </button>
            <button
              aria-label='Notifications' onClick={() => onTabChange('parent-notifications')}
              className="bg-white text-gray-700 p-2 rounded-full hover:bg-gray-50 transition shadow-sm border border-gray-100 relative"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-blue-500 border-2 border-white rounded-full"></span>
              )}
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {rooms.length>1&&<label className="block font-semibold text-slate-700">Student
            <select className="mt-2 block w-full rounded-2xl bg-white p-3 shadow-sm" value={selected} onChange={e=>select(e.target.value)}>
              {rooms.map(r=><option key={r.room} value={r.room}>{r.name}</option>)}
            </select>
          </label>}
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-lg rounded-3xl p-5 shadow-lg border border-white/40 flex flex-col gap-4 relative overflow-hidden"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br from-blue-400/20 to-emerald-400/20 rounded-full blur-2xl pointer-events-none"></div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="w-16 h-16 border-4 border-white shadow-sm">

                  <AvatarFallback className="bg-gradient-to-br from-blue-100 to-emerald-100 text-blue-700 text-xl font-bold">
                    {childName.charAt(0)}
                  </AvatarFallback>
                </Avatar>

              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{childName}</h2>
                <p className="text-sm text-gray-500">{childGrade}</p>
              </div>
            </div>

            {loading&&<p role="status">Loading school records...</p>}
            {error&&<p role="alert">{error}</p>}
            <div className="grid grid-cols-2 gap-3">
              <button className="rounded-2xl bg-sky-50 p-3 text-left" onClick={()=>onTabChange("parent-erp")}>
                <span className="block text-sm text-slate-600">Latest result</span>
                <strong className="text-xl text-sky-900">{marks.length?marks[0].score+" / "+marks[0].max:"—"}</strong>
                <span className="block break-words text-sm">{marks[0]?.subject||"No marks yet"}</span>
              </button>
              <button className="rounded-2xl bg-emerald-50 p-3 text-left" onClick={()=>onTabChange("parent-erp")}>
                <span className="block text-sm text-slate-600">Attendance</span>
                <strong className="text-xl text-teal-900">{attendance.percentage===null?"—":attendance.percentage+"%"}</strong>
                <span className="block text-sm">This month</span>
              </button>
            </div>
            <button className="rounded-2xl bg-teal-800 py-3 font-bold text-white" onClick={()=>onTabChange("parent-learning")}>Learning progress</button>
          </motion.div>

          {/* Quick Insights */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h3 className="text-sm font-bold text-gray-800 mb-3 ml-1">Quick Insights</h3>
            <div className="grid grid-cols-2 gap-4">
              <button type="button"
                onClick={onNavigateToLocation}
                className="w-full text-left bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm flex flex-col gap-2 cursor-pointer hover:bg-white/90 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Location</p>
                  <p className="text-lg font-bold text-gray-800">Last shared</p>
                </div>
              </button>

              <button type="button"
                onClick={onNavigateToReportCard}
                className="w-full text-left bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm flex flex-col gap-2 cursor-pointer hover:bg-white/90 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                  <FileText className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Report Card</p>
                  <p className="text-lg font-bold text-gray-800">View results</p>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Shortcut Actions */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 className="text-sm font-bold text-gray-800 mb-3 ml-1">Quick Actions</h3>
            <div className="grid grid-cols-3 gap-3">
              <button onClick={() => onTabChange('parent-erp')} className="flex flex-col items-center gap-2 p-3 bg-white/70 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm hover:bg-white transition">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-indigo-500" />
                </div>
                <span className="text-xs font-semibold text-gray-700">Open ERP</span>
              </button>
              <button onClick={() => onTabChange('parent-reports')} className="flex flex-col items-center gap-2 p-3 bg-white/70 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm hover:bg-white transition">
                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-amber-500" />
                </div>
                <span className="text-xs font-semibold text-gray-700">Reports</span>
              </button>
              <button onClick={() => onTabChange('parent-emergency')} className="flex flex-col items-center gap-2 p-3 bg-white/70 backdrop-blur-md rounded-2xl border border-red-50/50 shadow-sm hover:bg-red-50/50 transition">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-red-500" />
                </div>
                <span className="text-xs font-semibold text-red-600">SOS Status</span>
              </button>
            </div>
          </motion.div>

          {/* Legacy Tools / Other Links */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h3 className="text-sm font-bold text-gray-800 mb-3 ml-1">Community & progress</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button type="button" onClick={() => onTabChange('parent-community')} className="w-full text-left bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-white transition text-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-1">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                </div>
                <h4 className="text-sm font-bold text-gray-800">Parent Community</h4>
              </button>
              <button type="button" onClick={() => onTabChange('growth-timeline')} className="w-full text-left bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-white transition text-center">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mb-1">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                </div>
                <h4 className="text-sm font-bold text-gray-800">Growth Timeline</h4>
              </button>
            </div>

            <h3 className="text-sm font-bold text-gray-800 mb-3 ml-1">Digital Wellbeing Tools</h3>
            <div className="space-y-3">
              <button type="button" onClick={() => onTabChange('parent-screentime')} className="w-full text-left bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm flex items-center justify-between cursor-pointer hover:bg-white transition">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800">Focus time</h4>
                    <p className="text-xs text-gray-500">View the shared study timer</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <button type="button" onClick={() => onTabChange('parent-health')} className="w-full text-left bg-white/70 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-sm flex items-center justify-between cursor-pointer hover:bg-white transition">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-rose-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800">Health & Activity</h4>
                    <p className="text-xs text-gray-500">View manual readings</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <ParentBottomNavbar
        activeTab="parent-home"
        onTabChange={onTabChange}
      />
    </div>
  );
}
