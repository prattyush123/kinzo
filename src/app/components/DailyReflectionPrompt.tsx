import { Brain, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface DailyReflectionPromptProps {
  onClick: () => void;
}

export function DailyReflectionPrompt({ onClick }: DailyReflectionPromptProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB] rounded-[20px] p-5 shadow-lg mb-6 relative overflow-hidden"
    >
      {/* Sparkle Effect */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute top-2 right-2"
      >
        <Sparkles className="w-6 h-6 text-white/50" />
      </motion.div>

      <div className="flex items-start gap-3">
        <div className="bg-white/30 p-3 rounded-full">
          <Brain className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex-1">
          <h4 className="text-white mb-2">Time for Reflection! 💭</h4>
          <p className="text-white/90 text-sm mb-3">
            Share how you felt during today's learning session. Your feedback helps us personalize your experience!
          </p>
          
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="bg-white text-[#A8E6CF] px-4 py-2 rounded-xl text-sm hover:shadow-md transition-all"
          >
            Share My Feelings ✨
          </motion.button>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="mt-4 flex items-center gap-2">
        <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '75%' }}
            className="h-full bg-white rounded-full"
          />
        </div>
        <span className="text-xs text-white/80">3/4 reflections this week</span>
      </div>
    </motion.div>
  );
}
