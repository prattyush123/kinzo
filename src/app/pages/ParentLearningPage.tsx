import { ArrowLeft, BookOpen, TrendingUp, TrendingDown, Award, Clock, Target, Download, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { ParentBottomNavbar } from '../components/ParentBottomNavbar';
import { learningData, davidProfile } from '../data/davidData';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Progress } from '../components/ui/progress';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';

interface ParentLearningPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}

export function ParentLearningPage({ onTabChange, onBack }: ParentLearningPageProps) {
  const pieData = learningData.subjectProgress.map(subject => ({
    name: subject.subject,
    value: subject.progress,
    color: subject.color,
  }));

  const handleDownloadReport = () => {
    toast.success('📄 Weekly Report Downloaded!');
  };

  const handleWatchReplay = (lesson: string) => {
    toast.info(`▶️ Playing replay: ${lesson}`);
  };

  const handleAssignReward = (points: number, reward: string) => {
    toast.success(`🎁 Reward assigned! ${reward} (+${points} bonus minutes)`);
  };

  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pb-24">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] p-6">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={onBack}
                className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              <div className="flex-1">
                <h1 className="text-white">Learning Insights</h1>
                <p className="text-white/90 text-sm mt-1">{davidProfile.name}'s Academic Progress</p>
              </div>
            </div>

            {/* Quick Summary Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-[16px] p-3 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-xs opacity-90">Today</span>
                </div>
                <p className="text-2xl">{learningData.dailySummary.lessonsCompleted}</p>
                <p className="text-xs mt-1 opacity-80">Lessons Completed</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-[16px] p-3 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs opacity-90">This Week</span>
                </div>
                <p className="text-2xl">{learningData.weeklyData.reduce((sum, day) => sum + day.lessons, 0)}</p>
                <p className="text-xs mt-1 opacity-80">Total Lessons</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {/* Daily Summary */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-[#5EB8F5]" />
                Daily Learning Summary
              </h3>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gradient-to-br from-[#5EB8F5]/10 to-[#5EB8F5]/5 rounded-xl p-3">
                  <p className="text-xs text-gray-600">Study Time</p>
                  <p className="text-xl text-gray-800 mt-1">{Math.floor(learningData.dailySummary.studyTime / 60)}h {learningData.dailySummary.studyTime % 60}m</p>
                </div>
                <div className="bg-gradient-to-br from-[#A8E6CF]/10 to-[#A8E6CF]/5 rounded-xl p-3">
                  <p className="text-xs text-gray-600">Quizzes</p>
                  <p className="text-xl text-gray-800 mt-1">{learningData.dailySummary.quizzesCompleted}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-[#A8E6CF]/10 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-[#A8E6CF]" />
                    <span className="text-xs text-gray-600">Top Performing</span>
                  </div>
                  <p className="text-sm text-gray-800">{learningData.dailySummary.topSubject}</p>
                </div>
                <div className="p-3 bg-[#FF6B6B]/10 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingDown className="w-4 h-4 text-[#FF6B6B]" />
                    <span className="text-xs text-gray-600">Needs Focus</span>
                  </div>
                  <p className="text-sm text-gray-800">{learningData.dailySummary.needsImprovement}</p>
                </div>
              </div>
            </div>

            {/* Weekly Progress Chart */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-800">Weekly Study Time</h3>
                <button
                  onClick={handleDownloadReport}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white px-3 py-1 rounded-xl text-sm"
                >
                  <Download className="w-4 h-4" />
                  Report
                </button>
              </div>
              
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={learningData.weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="minutes" fill="#5EB8F5" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Skill Growth Tracker */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#FFD97D]" />
                Skill Growth Tracker
              </h3>

              <div className="space-y-3">
                {learningData.subjectProgress.map((subject, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: subject.color }}
                        />
                        <span className="text-sm text-gray-700">{subject.subject}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-600">Level {subject.level}</span>
                        <span className="text-sm text-gray-800">{subject.progress}%</span>
                        {subject.trend === 'up' ? (
                          <TrendingUp className="w-4 h-4 text-[#A8E6CF]" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-[#FF6B6B]" />
                        )}
                      </div>
                    </div>
                    <Progress 
                      value={subject.progress} 
                      className="h-2"
                      style={{ 
                        backgroundColor: `${subject.color}20`,
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Subject Distribution Pie Chart */}
              <div className="mt-6 h-64">
                <p className="text-sm text-gray-600 mb-3 text-center">Progress Distribution</p>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name.split(' ')[0]} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Lessons */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4">Recent Lessons</h3>
              <div className="space-y-3">
                {learningData.recentLessons.map((lesson, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                      style={{ 
                        background: `linear-gradient(135deg, ${learningData.subjectProgress.find(s => s.subject === lesson.subject)?.color}40 0%, ${learningData.subjectProgress.find(s => s.subject === lesson.subject)?.color}20 100%)`
                      }}
                    >
                      {lesson.subject === 'Mathematics' ? '🔢' : 
                       lesson.subject === 'Science' ? '🔬' : '💻'}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800">{lesson.lesson}</p>
                      <p className="text-xs text-gray-500 mt-1">{lesson.subject} • {lesson.time}</p>
                    </div>
                    <button
                      onClick={() => handleWatchReplay(lesson.lesson)}
                      className="bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] p-2 rounded-xl"
                    >
                      <Play className="w-4 h-4 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Rewards Panel */}
            <div className="bg-gradient-to-br from-[#FFD97D]/20 to-[#FFD97D]/10 rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#FFD97D]" />
                Assign Rewards
              </h3>

              <div className="bg-white rounded-xl p-4 mb-3">
                <p className="text-sm text-gray-700 mb-2">Total Focus Points Earned</p>
                <p className="text-3xl text-gray-800">{learningData.focusPoints} FP</p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => handleAssignReward(10, '10 min game time')}
                  className="w-full bg-white p-3 rounded-xl flex items-center justify-between hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🎮</span>
                    <div className="text-left">
                      <p className="text-sm text-gray-800">+10 Minutes Game Time</p>
                      <p className="text-xs text-gray-500">Reward for 5-day streak</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#5EB8F5]">Assign →</span>
                </button>

                <button
                  onClick={() => handleAssignReward(15, 'Ice cream treat')}
                  className="w-full bg-white p-3 rounded-xl flex items-center justify-between hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🍦</span>
                    <div className="text-left">
                      <p className="text-sm text-gray-800">Ice Cream Treat</p>
                      <p className="text-xs text-gray-500">For completing all lessons</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#5EB8F5]">Assign →</span>
                </button>

                <button
                  onClick={() => handleAssignReward(20, 'Movie night')}
                  className="w-full bg-white p-3 rounded-xl flex items-center justify-between hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🎬</span>
                    <div className="text-left">
                      <p className="text-sm text-gray-800">Family Movie Night</p>
                      <p className="text-xs text-gray-500">For top performance this week</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#5EB8F5]">Assign →</span>
                </button>
              </div>
            </div>

            {/* AI Insight */}
            <div className="bg-gradient-to-br from-[#B4A7D6]/20 to-[#B4A7D6]/10 rounded-[20px] p-5">
              <div className="flex items-start gap-3">
                <div className="bg-gradient-to-br from-[#B4A7D6] to-[#C8BEE6] p-2 rounded-xl">
                  <span className="text-xl">🤖</span>
                </div>
                <div>
                  <h4 className="text-gray-800 mb-2">AI-Generated Insight</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    David has shown strong consistency in Science but reduced activity in Social Science. Encourage a 15-min review before dinner.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <ParentBottomNavbar activeTab="parent-learning" onTabChange={onTabChange} />
        </div>
      </div>
    </>
  );
}
