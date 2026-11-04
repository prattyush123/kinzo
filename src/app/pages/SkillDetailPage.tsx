import { ArrowLeft, Trophy, Target, Play } from 'lucide-react';
import { motion } from 'motion/react';

interface SkillDetailPageProps {
  skill: {
    name: string;
    level: string;
    progress: number;
    icon: string;
    color: string;
  };
  onBack: () => void;
}

export function SkillDetailPage({ skill, onBack }: SkillDetailPageProps) {
  const subtopics = [
    { name: 'Basic Operations', progress: 100, status: 'completed' },
    { name: 'Fractions & Decimals', progress: 85, status: 'in-progress' },
    { name: 'Algebra Basics', progress: 60, status: 'in-progress' },
    { name: 'Geometry', progress: 0, status: 'locked' },
    { name: 'Statistics', progress: 0, status: 'locked' },
  ];

  const achievements = [
    { name: 'Perfect Score', description: '100% on 5 quizzes', icon: '🏆', unlocked: true },
    { name: 'Speed Demon', description: 'Complete 10 problems in 5 min', icon: '⚡', unlocked: true },
    { name: 'Consistency King', description: '7-day learning streak', icon: '🔥', unlocked: true },
    { name: 'Master Badge', description: 'Complete all modules', icon: '👑', unlocked: false },
  ];

  // Calculate circle progress
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.progress / 100) * circumference;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pb-24">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className={`bg-gradient-to-br ${skill.color} p-6 pb-8`}>
          <button
            onClick={onBack}
            className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all mb-4"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>

          <div className="text-center">
            <div className="text-6xl mb-4">{skill.icon}</div>
            <h1 className="text-white mb-2">{skill.name}</h1>
            <p className="text-white/90 text-sm">{skill.level}</p>
          </div>
        </div>

        {/* Progress Ring */}
        <div className="flex justify-center -mt-16 mb-6">
          <div className="bg-white rounded-full p-4 shadow-xl">
            <svg width="180" height="180" className="transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="90"
                cy="90"
                r={radius}
                stroke="#E5E7EB"
                strokeWidth="12"
                fill="none"
              />
              {/* Progress circle */}
              <circle
                cx="90"
                cy="90"
                r={radius}
                stroke="url(#gradient)"
                strokeWidth="12"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5EB8F5" />
                  <stop offset="100%" stopColor="#A8E6CF" />
                </linearGradient>
              </defs>
              {/* Center text */}
              <text
                x="90"
                y="90"
                textAnchor="middle"
                dy="7"
                className="text-3xl fill-gray-800"
                transform="rotate(90 90 90)"
              >
                {skill.progress}%
              </text>
            </svg>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Subtopics Section */}
          <div>
            <h3 className="text-gray-800 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-[#5EB8F5]" />
              Learning Modules
            </h3>

            <div className="space-y-3">
              {subtopics.map((subtopic, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-white rounded-[20px] p-4 shadow-md ${
                    subtopic.status === 'locked' ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        subtopic.status === 'completed' ? 'bg-[#A8E6CF]' :
                        subtopic.status === 'in-progress' ? 'bg-[#FFD97D]' :
                        'bg-gray-200'
                      }`}>
                        {subtopic.status === 'completed' ? (
                          <span className="text-white text-xl">✓</span>
                        ) : subtopic.status === 'in-progress' ? (
                          <Play className="w-5 h-5 text-white" />
                        ) : (
                          <span className="text-gray-400 text-xl">🔒</span>
                        )}
                      </div>
                      <div>
                        <h4 className="text-gray-800">{subtopic.name}</h4>
                        <p className="text-xs text-gray-500 mt-1">
                          {subtopic.status === 'completed' ? 'Completed' :
                           subtopic.status === 'in-progress' ? 'In Progress' :
                           'Locked'}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-600">{subtopic.progress}%</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        subtopic.status === 'completed' ? 'bg-[#A8E6CF]' :
                        subtopic.status === 'in-progress' ? 'bg-[#FFD97D]' :
                        'bg-gray-300'
                      }`}
                      style={{ width: `${subtopic.progress}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements Section */}
          <div>
            <h3 className="text-gray-800 mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#FFD97D]" />
              Achievements
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`rounded-[20px] p-4 text-center ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] shadow-md'
                      : 'bg-gray-100'
                  }`}
                >
                  <div className={`text-4xl mb-2 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                    {achievement.icon}
                  </div>
                  <h4 className={`text-sm ${achievement.unlocked ? 'text-gray-800' : 'text-gray-500'}`}>
                    {achievement.name}
                  </h4>
                  <p className={`text-xs mt-1 ${achievement.unlocked ? 'text-gray-700' : 'text-gray-400'}`}>
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Continue Learning Button */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white py-4 rounded-[20px] shadow-lg flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5" />
            <span>Continue Learning</span>
          </motion.button>

          {/* Stats Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-[16px] p-3 text-center shadow-md">
              <p className="text-xs text-gray-500">XP Earned</p>
              <h4 className="text-gray-800 mt-1">280</h4>
            </div>
            <div className="bg-white rounded-[16px] p-3 text-center shadow-md">
              <p className="text-xs text-gray-500">Lessons</p>
              <h4 className="text-gray-800 mt-1">12/20</h4>
            </div>
            <div className="bg-white rounded-[16px] p-3 text-center shadow-md">
              <p className="text-xs text-gray-500">Time Spent</p>
              <h4 className="text-gray-800 mt-1">8h 45m</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
