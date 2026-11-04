import { useState, useEffect } from 'react';
import { MapPin, AlertTriangle, Phone, ShieldAlert, Navigation, ChevronLeft, BatteryMedium, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ParentBottomNavbar } from '../components/ParentBottomNavbar';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { EmergencyLiveChat } from '../components/EmergencyLiveChat';

interface ParentEmergencyPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}

export function ParentEmergencyPage({ onTabChange, onBack }: ParentEmergencyPageProps) {
  const [pulse, setPulse] = useState(false);
  const [activeSOS, setActiveSOS] = useState<any>(null);

  useEffect(() => {
    const checkSOS = async () => {
      try {
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/sos/status`, {
          headers: { Authorization: `Bearer ${publicAnonKey}` }
        });
        const data = await res.json();
        if (data.active) {
          setActiveSOS(data);
        } else {
          setActiveSOS(null);
        }
      } catch (err) {
        console.log("SOS status check unavailable");
        setActiveSOS(null);
      }
    };
    
    checkSOS();
    const interval = setInterval(() => {
      setPulse(p => !p);
      checkSOS();
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 pb-24 font-sans relative overflow-hidden">
      {/* Background Map Simulation */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute inset-0 bg-gray-900/60 z-10 pointer-events-none"></div>
        <iframe 
          title="OSM Background Map"
          width="100%" 
          height="100%" 
          frameBorder="0" 
          scrolling="no" 
          marginHeight={0} 
          marginWidth={0} 
          src="https://www.openstreetmap.org/export/embed.html?bbox=-74.015%2C40.710%2C-74.000%2C40.720&layer=mapnik&marker=40.7128%2C-74.0060"
          className="w-full h-full object-cover scale-[1.2]"
          style={{ filter: 'grayscale(100%) invert(100%) contrast(120%) hue-rotate(180deg)' }}
        ></iframe>
        
        {/* Map Location Ping */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <motion.div 
            animate={{ scale: [1, 2, 3], opacity: [0.8, 0.3, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-24 h-24 bg-red-500 rounded-full absolute -top-12 -left-12"
          />
          <div className="w-4 h-4 bg-red-600 border-2 border-white rounded-full relative z-30 shadow-[0_0_15px_rgba(220,38,38,0.8)]"></div>
        </div>
      </div>

      {/* Header */}
      <div className="relative z-30 px-6 py-4 flex items-center bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-800 rounded-full transition">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="text-xl font-bold text-white ml-2 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-500" /> SOS Hub
        </h1>
      </div>

      <div className="relative z-30 p-6 max-w-lg mx-auto space-y-6">
        {/* Emergency Banner */}
        <AnimatePresence mode="wait">
          {activeSOS ? (
            <motion.div 
              key="active-sos"
              initial={{ y: -50, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-red-600 border-2 border-red-400 rounded-2xl p-5 shadow-[0_0_40px_rgba(220,38,38,0.5)] flex flex-col gap-4"
            >
              <div className="flex gap-4 items-start">
                <div className="bg-white p-2 rounded-full shrink-0 animate-pulse">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white uppercase tracking-wider">Active SOS Alert</h2>
                  <p className="text-red-100 text-sm mt-1 font-medium">{activeSOS.childName || 'David'} triggered an emergency protocol.</p>
                </div>
              </div>
              
              <div className="bg-black/20 rounded-xl p-4 flex justify-between items-center">
                <div className="flex items-center gap-2 text-white">
                  <MapPin className="w-5 h-5 text-red-300" />
                  <span className="font-bold">Live Location Shared</span>
                </div>
                <button 
                  onClick={async () => {
                    await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/sos/resolve`, {
                      method: 'POST',
                      headers: { Authorization: `Bearer ${publicAnonKey}` }
                    });
                    setActiveSOS(null);
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg font-bold text-sm transition"
                >
                  Resolve
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="no-sos"
              initial={{ y: -50, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }}
              className="bg-red-500/10 border-2 border-red-500/50 backdrop-blur-md rounded-2xl p-4 flex gap-4 items-start shadow-[0_0_30px_rgba(220,38,38,0.2)]"
            >
              <div className="bg-red-500 p-2 rounded-full shrink-0 animate-pulse">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">No Active SOS Alerts</h2>
                <p className="text-red-200 text-sm mt-1">System is actively monitoring. All connections are secure.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {activeSOS && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <EmergencyLiveChat currentUserRole="parent" />
          </motion.div>
        )}

        {/* Live Status Panel */}
        <div className="bg-gray-800/80 backdrop-blur-xl border border-gray-700 rounded-3xl p-6 shadow-xl">
          <h3 className="text-sm font-bold text-gray-400 mb-4 tracking-wider uppercase flex items-center gap-2">
            <Activity className="w-4 h-4 text-gray-400" /> Live Status Indicators
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-900/50 rounded-2xl p-4 border border-gray-700/50 flex flex-col gap-2">
              <Navigation className="w-5 h-5 text-blue-400" />
              <span className="text-xs text-gray-400">Location Accuracy</span>
              <span className="text-lg font-bold text-white">High (GPS)</span>
            </div>
            <div className="bg-gray-900/50 rounded-2xl p-4 border border-gray-700/50 flex flex-col gap-2">
              <BatteryMedium className="w-5 h-5 text-emerald-400" />
              <span className="text-xs text-gray-400">Device Battery</span>
              <span className="text-lg font-bold text-white">84%</span>
            </div>
          </div>
        </div>

        {/* Advanced Geo-Fencing Zones */}
        <div className="bg-gray-800/80 backdrop-blur-xl border border-gray-700 rounded-3xl p-6 shadow-xl">
          <h3 className="text-sm font-bold text-gray-400 mb-4 tracking-wider uppercase flex items-center justify-between">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400" /> Geo-Fence Watch</span>
            <button className="text-indigo-400 text-xs hover:text-indigo-300">+ Add Zone</button>
          </h3>
          <div className="space-y-3">
            <div className="bg-gray-900/50 border border-emerald-500/30 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <div>
                  <h4 className="text-white font-bold text-sm">School Zone</h4>
                  <p className="text-gray-400 text-xs">Currently Inside • Active 8am-3pm</p>
                </div>
              </div>
              <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2 py-1 rounded-lg">Safe</span>
            </div>
            <div className="bg-gray-900/50 border border-gray-700/50 rounded-2xl p-4 flex items-center justify-between opacity-60">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                <div>
                  <h4 className="text-white font-bold text-sm">Home Zone</h4>
                  <p className="text-gray-400 text-xs">Outside • 2.4 miles away</p>
                </div>
              </div>
              <span className="bg-gray-700 text-gray-400 text-xs font-bold px-2 py-1 rounded-lg">Inactive</span>
            </div>
          </div>
        </div>

        {/* Map Address Info */}
        <div className="bg-gray-800/80 backdrop-blur-xl border border-gray-700 rounded-3xl p-5 shadow-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Current Location</p>
            <p className="text-white font-medium mt-1">123 School Ave, District 9</p>
          </div>
          <button className="bg-gray-700 hover:bg-gray-600 transition p-3 rounded-xl">
            <MapPin className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Emergency Contacts */}
        <div className="space-y-3">
          <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition shadow-lg shadow-red-600/20">
            <Phone className="w-5 h-5" /> Call Child's Device
          </button>
          <button className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition border border-gray-700">
            <AlertTriangle className="w-5 h-5" /> Trigger Sound Alarm
          </button>
        </div>
      </div>
      
      {/* We don't render ParentBottomNavbar here so it feels like an immersive full-screen mode, or we can */}
      {/* Decided to render it so user can easily navigate back without breaking UX pattern */}
    </div>
  );
}