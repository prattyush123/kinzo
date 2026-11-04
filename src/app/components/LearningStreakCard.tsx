import { Flame, Trophy, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { ConfettiCelebration } from './ConfettiCelebration';

interface LearningStreakCardProps {
  streakDays: number;
  totalXP: number;
  currentLevel: number;
  xpToNextLevel: number;
  currentXP: number;
}

export function LearningStreakCard({ 
  streakDays, 
  totalXP, 
  currentLevel,
  xpToNextLevel,
  currentXP 
}: LearningStreakCardProps) {
  const progressPercent = (currentXP / xpToNextLevel) * 100;
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiMessage, setConfettiMessage] = useState('');

  // Celebrate milestones
  useEffect(() => {
    if (streakDays % 7 === 0 && streakDays > 0) {
      setConfettiMessage(`🔥 ${streakDays} Day Streak!`);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [streakDays]);

  // Celebrate level up
  useEffect(() => {
    if (progressPercent >= 100) {
      setConfettiMessage(`⭐ Level ${currentLevel + 1} Unlocked!`);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [progressPercent, currentLevel]);

  return (
    <>
      <ConfettiCelebration trigger={showConfetti} message={confettiMessage} />
      <div className="bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] rounded-[20px] p-5 shadow-lg mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-gray-800 flex items-center gap-2">
            <Flame className="w-6 h-6 text-[#FF6B6B]" />
            Learning Streak
          </h3>
          <p className="text-sm text-gray-700 mt-1">Keep the momentum going!</p>
        </div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-white/50 rounded-full px-4 py-2"
        >
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#FF6B6B]" />
            <span className="text-2xl text-gray-800">{streakDays}</span>
          </div>
          <p className="text-xs text-gray-600 text-center">days</p>
        </motion.div>
      </div>

      {/* XP Progress */}
      <div className="bg-white/50 rounded-[20px] p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-[#5EB8F5]" />
            <span className="text-sm text-gray-700">Level {currentLevel}</span>
          </div>
          <span className="text-xs text-gray-600">{currentXP} / {xpToNextLevel} XP</span>
        </div>
        
        {/* Progress Bar */}
        <div className="h-3 bg-white/50 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] rounded-full"
          />
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#FFD97D]" />
            <span className="text-xs text-gray-700">Total XP: {totalXP}</span>
          </div>
          <span className="text-xs text-[#5EB8F5]">{Math.round(progressPercent)}% to next level</span>
        </div>
      </div>

      {/* Motivation Message */}
      <div className="mt-3 text-center">
        {streakDays >= 7 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-2 bg-white/70 px-4 py-2 rounded-full"
          >
            <span className="text-xl">🎉</span>
            <span className="text-sm text-gray-700">Amazing! You've studied {streakDays} days in a row!</span>
          </motion.div>
        )}
      </div>
    </div>
    </>
  );
}
