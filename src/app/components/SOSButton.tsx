import { AlertCircle, MapPin, Radio, ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function SOSButton() {
  const [sosState, setSosState] = useState<'idle' | 'sending' | 'active'>('idle');

  const handleSOSClick = async () => {
    setSosState('sending');
    try {
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/sos/trigger`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          childName: 'David',
          location: { lat: 37.7749, lng: -122.4194 } // placeholder coords
        })
      });
      // Simulate network connecting delay for the UI
      setTimeout(() => {
        setSosState('active');
      }, 2500);
    } catch (e) {
      console.log('SOS service unavailable, alert not sent');
      setSosState('idle');
    }
  };

  const handleCancel = async () => {
    setSosState('idle');
    try {
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/sos/resolve`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
    } catch(e) {
      console.log('SOS cancel request failed');
    }
  };

  return (
    <>
      <motion.button
        onClick={handleSOSClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 left-6 z-40 w-16 h-16 bg-gradient-to-br from-[#EF233C] to-[#D90429] rounded-full shadow-[0_8px_30px_rgba(239,35,60,0.4)] flex items-center justify-center border-2 border-white/20"
        animate={{
          boxShadow: [
            '0 0 0 0 rgba(239, 35, 60, 0.4)',
            '0 0 0 15px rgba(239, 35, 60, 0)',
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      >
        <AlertCircle className="w-8 h-8 text-white" />
      </motion.button>

      <AnimatePresence>
        {sosState !== 'idle' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md px-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[32px] p-8 max-w-sm w-full shadow-2xl relative overflow-hidden flex flex-col items-center text-center"
            >
              {/* Animated Background Gradients */}
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#EF233C]/10 to-transparent" />
              
              {sosState === 'sending' ? (
                <>
                  <div className="relative mb-6">
                    <motion.div
                      animate={{ scale: [1, 1.5, 2], opacity: [0.8, 0.4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                      className="absolute inset-0 bg-[#EF233C] rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="w-20 h-20 bg-gradient-to-br from-[#EF233C] to-[#D90429] rounded-full flex items-center justify-center relative z-10 shadow-lg"
                    >
                      <Radio className="w-10 h-10 text-white" />
                    </motion.div>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-slate-800 mb-2 tracking-tight">Sending Alert...</h2>
                  <p className="text-slate-500 mb-8 font-medium">Connecting to emergency contacts and transmitting your live location.</p>
                  
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
                    <motion.div 
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2.5, ease: "linear" }}
                      className="h-full bg-[#EF233C] rounded-full"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="relative mb-6">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-20 h-20 bg-gradient-to-br from-[#EF233C] to-[#D90429] rounded-full flex items-center justify-center relative z-10 shadow-[0_0_30px_rgba(239,35,60,0.5)] border-4 border-white"
                    >
                      <ShieldCheck className="w-10 h-10 text-white" />
                    </motion.div>
                  </div>
                  
                  <h2 className="text-2xl font-bold text-[#EF233C] mb-2 tracking-tight">Alert Active</h2>
                  <p className="text-slate-600 mb-6 font-medium">Your parents have been notified. Live location is being shared.</p>
                  
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 w-full mb-8 flex items-center gap-4">
                    <div className="bg-[#EF233C]/10 p-3 rounded-full text-[#EF233C]">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</p>
                      <p className="text-slate-800 font-bold">Transmitting Location</p>
                    </div>
                    <motion.div 
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-3 h-3 bg-[#EF233C] rounded-full"
                    />
                  </div>
                </>
              )}

              <button 
                onClick={handleCancel}
                className="text-slate-400 font-bold hover:text-slate-600 transition-colors py-2 px-6 rounded-full hover:bg-slate-50"
              >
                Cancel Alert
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
