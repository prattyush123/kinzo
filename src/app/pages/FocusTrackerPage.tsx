import { PageLayout } from '../components/PageLayout';
import { Target, Award, Zap, TrendingUp, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface FocusTrackerPageProps {
  onBack: () => void;
}

export function FocusTrackerPage({ onBack }: FocusTrackerPageProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const currentPoints = 15;
  const targetPoints = 50;
  const percentage = (currentPoints / targetPoints) * 100;

  const weeklyProgress = [
    { day: 'Mon', points: 45, target: 50 },
    { day: 'Tue', points: 52, target: 50 },
    { day: 'Wed', points: 38, target: 50 },
    { day: 'Thu', points: 50, target: 50 },
    { day: 'Fri', points: 48, target: 50 },
    { day: 'Sat', points: 55, target: 50 },
    { day: 'Sun', points: 15, target: 50 },
  ];

  const achievements = [
    { name: 'Mind Master', points: 50, icon: '🧠', unlocked: false, progress: 30 },
    { name: 'Focus Warrior', points: 100, icon: '⚔️', unlocked: false, progress: 15 },
    { name: 'Concentration King', points: 200, icon: '👑', unlocked: false, progress: 8 },
    { name: 'Study Star', points: 30, icon: '⭐', unlocked: true, progress: 100 },
    { name: 'Quick Thinker', points: 25, icon: '⚡', unlocked: true, progress: 100 },
  ];

  const recentActivities = [
    { activity: 'Completed Math Practice', points: 15, time: '10 mins ago', icon: '📐' },
    { activity: 'Finished Spanish Lesson', points: 20, time: '45 mins ago', icon: '🌍' },
    { activity: 'Focus Mode: 30 minutes', points: 10, time: '1 hour ago', icon: '🎯' },
  ];

  return (
    <PageLayout title="Focus Tracker" onBack={onBack}>
      {/* Today's Progress Ring */}
      <div className="bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] rounded-[20px] p-6 shadow-lg mb-6 relative overflow-hidden">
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
            <p className="text-3xl text-gray-800 mt-2">+{currentPoints}🔥</p>
            <p className="text-sm text-gray-600 mt-3">
              {targetPoints - currentPoints} points to Mind Master badge
            </p>
            <button
              onClick={() => setShowConfetti(!showConfetti)}
              className="mt-4 bg-white/50 px-4 py-2 rounded-xl text-sm text-gray-800 hover:bg-white/70 transition-all"
            >
              Keep Going! 💪
            </button>
          </div>
          <div className="relative w-32 h-32">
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
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl text-gray-800">{Math.round(percentage)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Overview */}
      <div className="bg-white rounded-[20px] p-5 shadow-lg mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#5EB8F5]" />
            This Week's Focus
          </h3>
          <span className="text-xs text-[#A8E6CF]">5 days goal reached!</span>
        </div>
        <div className="space-y-3">
          {weeklyProgress.map((day, index) => {
            const dayPercentage = (day.points / day.target) * 100;
            const achieved = day.points >= day.target;
            return (
              <div key={index} className="flex items-center gap-3">
                <span className="text-sm text-gray-600 w-10">{day.day}</span>
                <div className="flex-1 bg-gray-100 h-8 rounded-xl overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(dayPercentage, 100)}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className={`h-full ${
                      achieved
                        ? 'bg-gradient-to-r from-[#A8E6CF] to-[#C1EDDB]'
                        : 'bg-gradient-to-r from-[#FFD97D] to-[#FFE29E]'
                    } rounded-xl flex items-center justify-center`}
                  >
                    {day.points > 20 && (
                      <span className="text-xs text-gray-700">{day.points} pts</span>
                    )}
                  </motion.div>
                </div>
                {achieved && <span className="text-lg">✓</span>}
              </div>
            );
          })}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-sm text-gray-600">
          <span>Total: 303 points</span>
          <span>Avg: 43 pts/day</span>
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#FFD97D]" />
          Achievements
        </h3>
        <div className="space-y-3">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: achievement.unlocked ? 1.02 : 1 }}
              className={`bg-white rounded-[20px] p-4 shadow-md ${
                !achievement.unlocked ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`text-3xl ${
                    achievement.unlocked ? '' : 'grayscale opacity-50'
                  }`}
                >
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-800">{achievement.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {achievement.unlocked
                      ? 'Unlocked! 🎉'
                      : `${achievement.points} focus points needed`}
                  </p>
                </div>
                {achievement.unlocked && (
                  <div className="bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB] px-3 py-1 rounded-lg">
                    <span className="text-xs text-white">Earned</span>
                  </div>
                )}
              </div>
              {!achievement.unlocked && (
                <div className="bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] rounded-full"
                    style={{ width: `${achievement.progress}%` }}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#FF6B6B]" />
          Recent Activity
        </h3>
        <div className="space-y-3">
          {recentActivities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[20px] p-4 shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl bg-gradient-to-br from-[#5EB8F5] to-[#A8E6CF] p-3 rounded-xl">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <p className="text-gray-800">{item.activity}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#FFD97D]">+{item.points}</p>
                  <p className="text-xs text-gray-500">points</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Motivation Card */}
      <div className="bg-gradient-to-br from-[#5EB8F5] to-[#A8E6CF] rounded-[20px] p-5 shadow-lg">
        <div className="flex items-center gap-3 text-white">
          <TrendingUp className="w-10 h-10" />
          <div>
            <h4>You're On Fire! 🔥</h4>
            <p className="text-sm opacity-90 mt-1">
              Keep up the amazing focus streak. You're 35 points away from a new badge!
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
