import { motion, AnimatePresence } from 'motion/react';
import { Trophy, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
}

interface AchievementToastProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export function AchievementToast({ achievement, onClose }: AchievementToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (achievement) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [achievement, onClose]);

  return (
    <AnimatePresence>
      {isVisible && achievement && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          className="fixed top-24 right-6 z-50 max-w-sm"
        >
          <div className="bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] rounded-[20px] p-4 shadow-2xl border-2 border-white">
            {/* Close Button */}
            <button
              onClick={() => {
                setIsVisible(false);
                setTimeout(onClose, 300);
              }}
              className="absolute top-2 right-2 bg-white/30 p-1 rounded-full hover:bg-white/50 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-white/30 p-2 rounded-full">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-white">Achievement Unlocked! 🎉</h4>
            </div>

            {/* Content */}
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: 3, duration: 0.5 }}
                className="text-5xl"
              >
                {achievement.icon}
              </motion.div>
              
              <div className="flex-1">
                <h3 className="text-gray-800">{achievement.title}</h3>
                <p className="text-sm text-gray-700 mt-1">{achievement.description}</p>
                
                {/* XP Reward */}
                <div className="mt-2 bg-white/50 inline-block px-3 py-1 rounded-lg">
                  <span className="text-sm text-gray-800">+{achievement.xpReward} XP ⭐</span>
                </div>
              </div>
            </div>

            {/* Progress Bar Animation */}
            <div className="mt-3 h-1 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 5, ease: 'linear' }}
                className="h-full bg-white rounded-full"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
