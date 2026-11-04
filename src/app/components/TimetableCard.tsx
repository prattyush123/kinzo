import { Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface TimetableCardProps {
  onClick?: () => void;
}

export function TimetableCard({ onClick }: TimetableCardProps) {
  const schedule = [
    { time: '09:00', activity: 'Math Class', color: 'bg-[#4CA1D9]' },
    { time: '11:00', activity: 'Art Time', color: 'bg-[#FFD166]' },
    { time: '14:00', activity: 'Sports', color: 'bg-[#88BCA1]' },
    { time: '16:00', activity: 'Reading', color: 'bg-[#FF6B6B]' },
  ];

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white border border-slate-100 rounded-[28px] p-5 shadow-sm transition-all duration-300 cursor-pointer relative overflow-hidden group"
    >
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#88BCA1]/10 rounded-full blur-2xl group-hover:bg-[#88BCA1]/15 transition-colors duration-500" />
      
      <div className="flex items-center gap-3 mb-5 relative z-10">
        <div className="bg-gradient-to-br from-[#88BCA1] to-[#6D9B81] p-2.5 rounded-2xl shadow-sm text-white">
          <Calendar className="w-5 h-5" />
        </div>
        <h3 className="text-slate-800 font-bold tracking-tight">Timetable</h3>
      </div>
      
      <div className="space-y-4 relative z-10">
        {schedule.map((item, index) => (
          <div key={index} className="flex items-center gap-3 group/item">
            <div className={`w-2.5 h-2.5 rounded-full ${item.color} shadow-sm group-hover/item:scale-125 transition-transform`} />
            <span className="text-[11px] font-bold text-slate-400 w-10 tracking-wide">{item.time}</span>
            <span className="text-[13px] font-medium text-slate-700 bg-slate-50 px-2 py-1 rounded-md border border-slate-100 flex-1">{item.activity}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
