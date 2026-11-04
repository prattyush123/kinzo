import { Timer, Play } from 'lucide-react';
import { motion } from 'motion/react';

interface ScreenTimeCardProps {
  onClick?: () => void;
}

export function ScreenTimeCard({ onClick }: ScreenTimeCardProps) {
  const percentage = 75; // 45 min left out of 60

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white border border-slate-100 rounded-[28px] p-5 shadow-sm transition-all duration-300 cursor-pointer relative overflow-hidden group"
    >
      <div className="absolute -left-6 -bottom-6 w-24 h-24 bg-[#FFD166]/5 rounded-full blur-2xl group-hover:bg-[#FFD166]/10 transition-colors duration-500" />
      
      <div className="flex items-center gap-3 mb-4 relative z-10">
        <div className="bg-gradient-to-br from-[#FFD166] to-[#F5B041] p-2.5 rounded-2xl shadow-sm text-white">
          <Timer className="w-5 h-5" />
        </div>
        <h3 className="text-slate-800 font-bold tracking-tight">Screen Time</h3>
      </div>
      
      <div className="flex items-center justify-center mb-5 relative z-10">
        <div className="relative w-28 h-28">
          <svg className="transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#F1F5F9"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="url(#gradient-screen)"
              strokeWidth="8"
              strokeDasharray={`${percentage * 2.51} 251`}
              strokeLinecap="round"
              className="drop-shadow-sm transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="gradient-screen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFD166" />
                <stop offset="100%" stopColor="#FF9F1C" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Left</span>
            <span className="text-xl font-extrabold text-slate-700">45<span className="text-xs font-semibold ml-0.5">m</span></span>
          </div>
        </div>
      </div>

      <button 
        onClick={(e) => { e.stopPropagation(); }}
        className="relative z-10 w-full bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 active:scale-95 font-medium text-sm"
      >
        <Play className="w-4 h-4 text-[#4CA1D9]" />
        <span>Start Focus Mode</span>
      </button>
    </motion.div>
  );
}
