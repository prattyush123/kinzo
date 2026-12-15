import {currentSOS,resolveSOS} from "../../auth/family";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, MapPin, Phone, MessageSquare, ChevronLeft } from 'lucide-react';

interface SOSData {
  active: boolean;
  room:string;id:string;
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
        const data=await currentSOS();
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
  }, [polling, viewState]);

  const handleOpenFull = () => {
    setViewState('full');
  };

  const handleCloseFull = () => {
    setViewState('banner');
  };

  const handleDismiss = async () => {
    if(!sosData)return;
    try{await resolveSOS(sosData);setViewState("hidden");setSosData(null)}
    catch{window.alert("Unable to resolve alert. Try again.")}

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
                  View alert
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

            <div className="flex-1 relative bg-slate-100">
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
                        {new Date(sosData.timestamp || Date.now()).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} • Location unavailable
                      </p>
                    </div>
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