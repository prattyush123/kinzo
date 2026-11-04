import { BookOpen, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface DreamToSkillCardProps {
  onClick?: () => void;
}

export function DreamToSkillCard({ onClick }: DreamToSkillCardProps) {
  const tasks = [
    { name: 'Math Practice', completed: true },
    { name: 'Spanish Lesson', completed: true },
    { name: 'Science Quiz', completed: false },
  ];

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white border border-slate-100 rounded-[28px] p-5 shadow-sm transition-all duration-300 cursor-pointer relative overflow-hidden group"
    >
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#4CA1D9]/5 rounded-full blur-2xl group-hover:bg-[#4CA1D9]/10 transition-colors duration-500" />
      
      <div className="flex items-center gap-3 mb-5 relative z-10">
        <div className="bg-gradient-to-br from-[#4CA1D9] to-[#88BCA1] p-2.5 rounded-2xl shadow-sm text-white">
          <BookOpen className="w-5 h-5" />
        </div>
        <h3 className="text-slate-800 font-bold tracking-tight">Dream to Skill</h3>
      </div>
      
      <div className="space-y-3 mb-5 relative z-10">
        {tasks.map((task, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full ${task.completed ? 'bg-gradient-to-br from-[#88BCA1] to-[#6D9B81] shadow-sm' : 'bg-slate-100 border border-slate-200'} flex items-center justify-center transition-colors`}>
              {task.completed && <span className="text-white text-[10px] font-bold">✓</span>}
            </div>
            <span className={`text-[13px] font-medium ${task.completed ? 'text-slate-400 line-through decoration-slate-300' : 'text-slate-600'}`}>
              {task.name}
            </span>
          </div>
        ))}
      </div>
      
      <div className="flex gap-2 relative z-10">
        <div className="bg-gradient-to-br from-[#FFF9E6] to-[#FFF3C2] border border-[#FFD166]/30 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
          <Award className="w-4 h-4 text-[#F5B041]" />
          <span className="text-xs font-bold text-[#B37700]">3 Badges</span>
        </div>
      </div>
    </motion.div>
  );
}
