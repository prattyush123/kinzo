import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface QuickStatCardProps {
  icon: string;
  label: string;
  value: string;
  gradient: string;
}

export function QuickStatCard({ icon, label, value, gradient }: QuickStatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.95 }}
      className={`min-w-[130px] bg-white border border-slate-100 rounded-[24px] p-4 shadow-sm cursor-pointer relative overflow-hidden group`}
    >
      <div className={`absolute top-0 right-0 w-16 h-16 ${gradient} opacity-10 rounded-bl-[100px] transition-transform duration-300 group-hover:scale-110`} />
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-sm ${gradient} text-white`}>
          {icon}
        </div>
      </div>
      <div>
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{label}</div>
        <div className="text-lg font-extrabold text-slate-700">{value}</div>
      </div>
    </motion.div>
  );
}
