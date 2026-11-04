import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { Target, Award } from 'lucide-react';
import { motion } from 'motion/react';

const skillData = [
  { skill: 'Math', value: 85, fullMark: 100 },
  { skill: 'Language', value: 65, fullMark: 100 },
  { skill: 'Science', value: 78, fullMark: 100 },
  { skill: 'Creativity', value: 72, fullMark: 100 },
  { skill: 'Critical Thinking', value: 80, fullMark: 100 },
  { skill: 'Problem Solving', value: 75, fullMark: 100 },
];

export function SkillRadarChart() {
  const overallScore = Math.round(
    skillData.reduce((acc, item) => acc + item.value, 0) / skillData.length
  );

  return (
    <div className="bg-white rounded-[20px] p-5 shadow-lg mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-gray-800 flex items-center gap-2">
            <Target className="w-5 h-5 text-[#5EB8F5]" />
            Skill Dashboard 2.0
          </h3>
          <p className="text-xs text-gray-500 mt-1">Your overall strengths</p>
        </div>
        <div className="bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] px-4 py-2 rounded-xl text-center">
          <p className="text-xs text-gray-600">Overall</p>
          <h3 className="text-gray-800">{overallScore}%</h3>
        </div>
      </div>

      {/* Radar Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={skillData} accessibilityLayer>
            <PolarGrid key="grid" stroke="#E5E7EB" />
            <PolarAngleAxis 
              key="angle"
              dataKey="skill" 
              tick={{ fill: '#6B7280', fontSize: 11 }}
            />
            <PolarRadiusAxis 
              key="radius"
              angle={90} 
              domain={[0, 100]}
              tick={{ fill: '#9CA3AF', fontSize: 10 }}
            />
            <Radar
              key="radar"
              name="Skills"
              dataKey="value"
              stroke="#5EB8F5"
              fill="#5EB8F5"
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Skill Strengths */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {skillData.slice(0, 4).map((skill, index) => (
          <div 
            key={index}
            className={`p-2 rounded-xl ${
              skill.value >= 80 ? 'bg-[#A8E6CF]/10' :
              skill.value >= 70 ? 'bg-[#FFD97D]/10' :
              'bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-700">{skill.skill}</p>
              <span className={`text-xs ${
                skill.value >= 80 ? 'text-[#A8E6CF]' :
                skill.value >= 70 ? 'text-[#FFD97D]' :
                'text-gray-500'
              }`}>
                {skill.value}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Mini Achievements */}
      <div className="mt-4 bg-gradient-to-r from-[#5EB8F5]/5 to-[#A8E6CF]/5 rounded-xl p-3">
        <h4 className="text-gray-800 mb-3 flex items-center gap-2 text-sm">
          <Award className="w-4 h-4 text-[#FFD97D]" />
          Achievement Badges
        </h4>
        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
          >
            <span className="text-2xl">🥇</span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB] w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
          >
            <span className="text-2xl">🥈</span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="bg-gradient-to-br from-[#FF6B6B] to-[#FF8E8E] w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
          >
            <span className="text-2xl">🥉</span>
          </motion.div>
          <div className="flex-1 ml-2">
            <p className="text-xs text-gray-700">3 badges earned</p>
            <p className="text-xs text-gray-500 mt-0.5">2 more to unlock Gold tier!</p>
          </div>
        </div>
      </div>

      {/* Goal Tracker */}
      <div className="mt-4 bg-white border-2 border-dashed border-[#5EB8F5]/30 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-2">
          <Target className="w-4 h-4 text-[#5EB8F5]" />
          <h4 className="text-sm text-gray-800">Weekly Goal</h4>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-600">Finish Algebra Module 3 by Sunday</p>
          <div className="bg-[#A8E6CF]/20 px-2 py-1 rounded-lg">
            <span className="text-xs text-[#A8E6CF]">60%</span>
          </div>
        </div>
        <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '60%' }}
            className="h-full bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
