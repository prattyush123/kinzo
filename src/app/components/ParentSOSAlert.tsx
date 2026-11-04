import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, MapPin, Phone, MessageSquare, ChevronLeft } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface SOSData {
  active: boolean;
  childName?: string;
  timestamp?: string;
  location?: { lat: number; lng: number };
}

export function ParentSOSAlert() {
  const [sosData, setSosData] = useState<SOSData | null>(null);
  const [viewState, setViewState] = useState<'hidden' | 'banner' | 'full'>('hidden');
  const [polling, setPolling] = useState(true);

  useEffect(() => {
    let interval: any;
    
    const checkSOSStatus = async () => {
      if (!polling) return;
      try {
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/sos/status`, {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        });
        const data = await response.json();
        
        if (data.active) {
          setSosData(data);
          if (viewState === 'hidden') {
            setViewState('banner');
            // Play a simulated sound effect here in a real app
          }
        } else {
          setSosData(null);
          setViewState('hidden');
        }
      } catch (e) {
        console.log("SOS status service unavailable");
        setSosData(null);
      }
    };

    // Poll every 3 seconds
    interval = setInterval(checkSOSStatus, 3000);
    // Initial check
    checkSOSStatus();

    return () => clearInterval(interval);
  }, [polling, viewState, projectId, publicAnonKey]);

  const handleOpenFull = () => {
    setViewState('full');
  };

  const handleCloseFull = () => {
    setViewState('banner');
  };

  const handleDismiss = async () => {
    setViewState('hidden');
    setPolling(false); // Stop polling briefly to prevent immediate reappearance
    setTimeout(() => setPolling(true), 10000); // Resume polling after 10s
    
    // Attempt to resolve the SOS on backend (simulate parent handling it)
    try {
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/sos/resolve`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
    } catch(e) {
      console.log("SOS resolve request failed");
    }
  };

  if (viewState === 'hidden' || !sosData) return null;

  return (
    <>
      {/* BANNER VIEW */}
      <AnimatePresence>
        {viewState === 'banner' && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-6 left-0 right-0 z-[100] px-4"
          >
            <div className="max-w-lg mx-auto">
              <div 
                onClick={handleOpenFull}
                className="bg-[#EF233C] rounded-[24px] p-4 shadow-[0_8px_30px_rgba(239,35,60,0.4)] flex items-center gap-4 cursor-pointer relative overflow-hidden"
              >
                {/* Pulsing background */}
                <motion.div
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute inset-0 bg-white/20"
                />
                
                <div className="bg-white p-3 rounded-2xl relative z-10 flex-shrink-0">
                  <motion.div
                    animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                  >
                    <AlertTriangle className="w-8 h-8 text-[#EF233C]" />
                  </motion.div>
                </div>
                
                <div className="flex-1 relative z-10">
                  <h3 className="text-white font-bold text-lg leading-tight uppercase tracking-wide">Emergency Alert</h3>
                  <p className="text-white/90 font-medium text-sm">from {sosData.childName || 'Your Child'}</p>
                </div>
                
                <div className="relative z-10 flex-shrink-0 bg-white/20 px-3 py-1.5 rounded-xl backdrop-blur-sm border border-white/20 text-white font-bold text-xs uppercase tracking-wider">
                  View Map
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL SCREEN MAP VIEW */}
      <AnimatePresence>
        {viewState === 'full' && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[110] bg-slate-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#EF233C] pt-12 pb-6 px-6 relative shadow-lg z-20">
              <div className="flex items-center gap-4 text-white">
                <button 
                  onClick={handleCloseFull}
                  className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors backdrop-blur-sm border border-white/20"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="flex-1 flex flex-col items-center">
                  <motion.div
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex items-center gap-2"
                  >
                    <AlertTriangle className="w-5 h-5" />
                    <h2 className="text-xl font-bold uppercase tracking-wider">SOS Active</h2>
                  </motion.div>
                </div>
                <div className="w-10" /> {/* Spacer for centering */}
              </div>
            </div>

            {/* Map Container */}
            <div className="flex-1 relative bg-slate-200">
              {/* Static Placeholder Map Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")' }}
              >
                <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]" />
              </div>

              {/* Central Map Pin */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.5, 2], opacity: [0.8, 0, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute w-12 h-12 bg-[#EF233C] rounded-full"
                />
                <div className="relative z-10 bg-[#EF233C] p-3 rounded-full shadow-lg border-4 border-white">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div className="mt-3 bg-white px-4 py-2 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center">
                  <span className="text-slate-800 font-bold">{sosData.childName || 'David'}'s Location</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <motion.div 
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-2 h-2 bg-[#06D6A0] rounded-full"
                    />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Live Location Active</span>
                  </div>
                </div>
              </div>

              {/* Floating Bottom Card */}
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <div className="bg-white rounded-[32px] p-6 shadow-2xl border border-slate-100">
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200 shadow-inner overflow-hidden">
                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${sosData.childName || 'David'}&backgroundColor=e3f2fd`} alt="avatar" className="w-full h-full" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">{sosData.childName || 'David'} triggered SOS</h3>
                      <p className="text-sm font-medium text-slate-500 mt-0.5">
                        {new Date(sosData.timestamp || Date.now()).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} • Coordinates updating...
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex flex-col items-center justify-center gap-2 py-4 bg-[#4CA1D9]/10 hover:bg-[#4CA1D9]/20 text-[#4CA1D9] rounded-[20px] transition-colors font-bold text-sm">
                      <Phone className="w-6 h-6" />
                      Call Child
                    </button>
                    <button className="flex flex-col items-center justify-center gap-2 py-4 bg-[#88BCA1]/10 hover:bg-[#88BCA1]/20 text-[#6D9B81] rounded-[20px] transition-colors font-bold text-sm">
                      <MessageSquare className="w-6 h-6" />
                      Message
                    </button>
                  </div>
                  
                  <button 
                    onClick={handleDismiss}
                    className="mt-4 w-full py-4 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-[20px] font-bold uppercase tracking-wider text-xs transition-colors border border-slate-200"
                  >
                    Resolve Emergency
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}