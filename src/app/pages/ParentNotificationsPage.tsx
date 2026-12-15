import {schoolNotifications} from "../../auth/family";
import { accountStore,write } from "../../auth/account";
import { useState, useEffect } from 'react';
import { ChevronLeft, Bell, BookOpen, UserCircle, Calendar, ShieldAlert, CheckCircle2, Loader2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ParentNotificationsPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}

export function ParentNotificationsPage({ onTabChange, onBack }: ParentNotificationsPageProps) {
  const [problem,showProblem]=useState("");
  const [filter, setFilter] = useState('all');
  const [notifications, setNotifications] = useState<any[]>([]);
  const [readTo,setReadTo]=useState(Number(accountStore.getItem("notifications-read-to")||0));
  const [loading, setLoading] = useState(true);
  useEffect(()=>{
    let alive=true,busy=false;
    async function refresh(){if(busy)return;busy=true;try{const items=await schoolNotifications();if(alive){setNotifications(items);showProblem("")}}catch{if(alive)showProblem("Updates unavailable. Retrying…")}finally{busy=false;if(alive)setLoading(false)}}
    refresh();const timer=setInterval(refresh,4000);
    return()=>{alive=false;clearInterval(timer)};
  },[]);
  const getIcon = (name: string) => {
    switch (name) {
      case 'BookOpen': return BookOpen;
      case 'Calendar': return Calendar;
      case 'UserCircle': return UserCircle;
      case 'ShieldAlert': return ShieldAlert;
      default: return Bell;
    }
  };

  const filteredNotifications = filter === 'all' ? notifications : notifications.filter(n => n.type === filter);

  const filters = [
    { id: 'all', label: 'All Updates' },
    { id: 'academic', label: 'Academic' },
    { id: 'attendance', label: 'Attendance' },
    { id: 'teacher', label: 'Teachers' },
    { id: 'system', label: 'System' },
  ];

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50"><Loader2 className="w-8 h-8 text-indigo-500 animate-spin" /></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl sticky top-0 z-30 px-6 py-4 flex items-center justify-between shadow-sm border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-800 ml-2">Notifications Feed</h1>
        </div>
        {problem&&<p role="alert">{problem}</p>}<button onClick={async()=>{const latest=Math.max(readTo,...notifications.map(n=>n.id));try{await write("notifications-read-to",String(latest));setReadTo(latest)}catch{window.alert("Unable to mark as read. Please try again.")}}} className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
          <CheckCircle2 className="w-4 h-4" /> Mark read
        </button>
      </div>

      <div className="max-w-lg mx-auto">
        {/* Filters Scrollable Panel */}
        <div className="overflow-x-auto hide-scrollbar px-6 py-4 flex gap-2 border-b border-gray-100 bg-white">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-all ${filter === f.id ? 'bg-gray-800 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Dynamic Scrollable Panel */}
        <div className="p-6 space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredNotifications.map((notif) => {
              const Icon = getIcon(notif.iconName);
              return (
                <motion.div
                  key={notif.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 relative overflow-hidden group hover:shadow-md transition-shadow"
                >
                  {notif.type === 'system' && <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>}
                  
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${notif.bg || 'bg-gray-100'}`}>
                    <Icon className={`w-6 h-6 ${notif.color || 'text-gray-500'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-gray-800 truncate pr-2">{notif.title}{notif.id>readTo && <small className="ml-2 text-indigo-600">New</small>}</h3>
                      <span className="text-[10px] font-bold text-gray-400 whitespace-nowrap shrink-0">{notif.time}</span>
                    </div>
                    <p className="text-xs font-semibold text-teal-800">{notif.student}</p><p className="text-sm text-gray-500 leading-snug">{notif.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          
          {filteredNotifications.length === 0 && (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No new notifications</p>
            </div>
          )}
          

        </div>
      </div>
    </div>
  );
}
