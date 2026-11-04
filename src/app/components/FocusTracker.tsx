import { motion } from 'motion/react';
import { useState } from 'react';

interface FocusTrackerProps {
  onClick?: () => void;
}

export function FocusTracker({ onClick }: FocusTrackerProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const currentPoints = 15;
  const targetPoints = 50;
  const percentage = (currentPoints / targetPoints) * 100;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] rounded-[20px] p-5 shadow-lg mb-6 relative overflow-hidden cursor-pointer"
    >
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: 0, x: Math.random() * 100 + '%', opacity: 1 }}
              animate={{ y: 300, opacity: 0 }}
              transition={{ duration: 2, delay: i * 0.1 }}
              className="absolute text-2xl"
            >
              {['🎉', '⭐', '✨'][i % 3]}
            </motion.div>
          ))}
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-gray-800 mb-1">Today's Focus</h3>
          <p className="text-2xl text-gray-800">+{currentPoints}🔥</p>
          <p className="text-xs text-gray-600 mt-2">Reach 50 for 'Mind Master' badge</p>
        </div>
        <div className="relative w-24 h-24">
          <svg className="transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="8"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#FF6B6B"
              strokeWidth="8"
              strokeDasharray={`${percentage * 2.51} 251`}
              strokeLinecap="round"
              initial={{ strokeDasharray: '0 251' }}
              animate={{ strokeDasharray: `${percentage * 2.51} 251` }}
              transition={{ duration: 1 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-gray-800">{Math.round(percentage)}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
