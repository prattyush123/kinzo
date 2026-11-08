import { accountStore } from "../../auth/account";
import { useState, useEffect } from 'react';
import { ChevronLeft, Bell, BookOpen, UserCircle, Calendar, ShieldAlert, CheckCircle2, Loader2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { projectId, publicAnonKey } from "../utils/supabase/info";

interface ParentNotificationsPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}

export function ParentNotificationsPage({ onTabChange, onBack }: ParentNotificationsPageProps) {
  const [filter, setFilter] = useState('all');
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [childId, setChildId] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const defaultNotifications = [
    { id: 1, type: 'academic', title: 'New Math Assignment', desc: 'Fractions worksheet is due tomorrow.', time: '2 hours ago', iconName: 'BookOpen', color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 2, type: 'attendance', title: 'Marked Present', desc: 'Child marked present in homeroom.', time: 'Today, 8:15 AM', iconName: 'Calendar', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 3, type: 'system', title: 'Device Battery Low', desc: 'Child\'s device is at 15% battery.', time: 'Yesterday', iconName: 'ShieldAlert', color: 'text-red-500', bg: 'bg-red-50' },
  ];

  const fetchNotifications = async (id: string) => {
    try {
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ action: 'get', key: `notifications_${id}` }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.value && Array.isArray(data.value)) {
          setNotifications(data.value);
          return;
        }
      }
      // Use default notifications if service unavailable or no data
      setNotifications(defaultNotifications);
    } catch (err) {
      console.log("Using default notifications");
      setNotifications(defaultNotifications);
    }
  };

  useEffect(() => {
    const initData = async () => {
      try {
        const storedUser = accountStore.getItem("kinzo_current_user");
        if (!storedUser) return;
        const user = JSON.parse(storedUser);

        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${publicAnonKey}` },
          body: JSON.stringify({ action: 'get', key: `connection_parent:${user.id}` }),
        });
        if (res.ok) {
          const parentRes = await res.json();

          if (parentRes.value && parentRes.value.length > 0) {
            const id = parentRes.value[0];
            setChildId(id);
            await fetchNotifications(id);
          }
        } else {
          setNotifications(defaultNotifications);
        }
      } catch (err) {
        console.log("Using default notification state");
        setNotifications(defaultNotifications);
      } finally {
        setLoading(false);
      }
    };

    initData();
  }, []);

  // Background Sync Simulation
  useEffect(() => {
    if (!childId) return;
    const interval = setInterval(() => {
      fetchNotifications(childId);
    }, 10000); // poll every 10 seconds for real background sync
    return () => clearInterval(interval);
  }, [childId]);

  const simulatePush = async () => {
    if (!childId) return;
    setIsSimulating(true);
    try {
      const types = [
        { type: 'teacher', title: 'Message from Ms. Davis', desc: 'Great participation in science class today!', iconName: 'UserCircle', color: 'text-purple-500', bg: 'bg-purple-50' },
        { type: 'academic', title: 'Grade Update', desc: 'Math Pop Quiz graded: A-', iconName: 'BookOpen', color: 'text-blue-500', bg: 'bg-blue-50' },
        { type: 'system', title: 'Geo-fence Alert', desc: 'Child arrived at School safely.', iconName: 'ShieldAlert', color: 'text-emerald-500', bg: 'bg-emerald-50' }
      ];
      const randomNotif = types[Math.floor(Math.random() * types.length)];
      
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/notifications/push`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${publicAnonKey}` },
        body: JSON.stringify({ childId, notification: randomNotif }),
      });
      
      await fetchNotifications(childId);
    } catch (error) {
      console.log("Push notification service unavailable");
    } finally {
      setIsSimulating(false);
    }
  };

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
        <button className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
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
                      <h3 className="font-bold text-gray-800 truncate pr-2">{notif.title}</h3>
                      <span className="text-[10px] font-bold text-gray-400 whitespace-nowrap shrink-0">{notif.time}</span>
                    </div>
                    <p className="text-sm text-gray-500 leading-snug">{notif.desc}</p>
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
          
          <button 
            onClick={simulatePush} 
            disabled={isSimulating}
            className="w-full mt-6 flex items-center justify-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-bold py-3 rounded-xl transition border border-indigo-200"
          >
            {isSimulating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            Trigger Edge Function Push
          </button>
        </div>
      </div>
    </div>
  );
}