import { Heart, Activity, Droplet, Moon, Wind, TrendingUp, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BottomNavbar } from '../components/BottomNavbar';
import { Progress } from '../components/ui/progress';

interface HealthPageProps {
  onTabChange: (tab: string) => void;
  onNavigateToHealthChart: () => void;
}

export function HealthPage({ onTabChange, onNavigateToHealthChart }: HealthPageProps) {
  const todayStats = [
    { label: 'Heart Rate', value: '72 bpm', icon: Heart, status: 'Normal', color: 'from-[#FF6B6B] to-[#FF8E8E]', progress: 80 },
    { label: 'Hydration', value: '6/8 glasses', icon: Droplet, status: 'Good', color: 'from-[#5EB8F5] to-[#7EC8F7]', progress: 75 },
    { label: 'Sleep', value: '7.5 hrs', icon: Moon, status: 'Great', color: 'from-[#B4A7D6] to-[#C9BFE3]', progress: 90 },
    { label: 'SpO₂', value: '98%', icon: Wind, status: 'Excellent', color: 'from-[#A8E6CF] to-[#C1EDDB]', progress: 98 },
  ];

  const healthGoals = [
    { goal: 'Drink 8 glasses of water', current: 6, target: 8, icon: '💧' },
    { goal: 'Sleep 8 hours tonight', current: 7.5, target: 8, icon: '😴' },
    { goal: '30 min physical activity', current: 20, target: 30, icon: '🏃' },
  ];

  const recentActivities = [
    { activity: 'Morning Walk', duration: '15 min', calories: '45 cal', time: '8:00 AM', icon: '🚶' },
    { activity: 'Sports Practice', duration: '30 min', calories: '120 cal', time: '3:00 PM', icon: '⚽' },
    { activity: 'Yoga Session', duration: '20 min', calories: '60 cal', time: '6:00 PM', icon: '🧘' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pb-24">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#FF6B6B] to-[#FF8E8E] p-8 pb-10 rounded-b-[40px] shadow-sm mb-6">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-white/10 rounded-full blur-xl" />
          
          <div className="relative z-10 flex items-center gap-4 mb-8">
            <div className="bg-white/20 p-3.5 rounded-2xl backdrop-blur-md shadow-sm border border-white/10">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div className="text-white flex-1">
              <h1 className="text-2xl font-bold tracking-tight">Health Dashboard</h1>
              <p className="text-sm text-white/80 font-medium mt-0.5">Track your wellness</p>
            </div>
          </div>

          {/* Daily Health Score */}
          <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/10 rounded-[24px] p-5 text-white shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider font-bold text-white/80">Today's Score</p>
                <h2 className="mt-0.5 text-lg font-bold">Excellent!</h2>
              </div>
              <div className="text-4xl font-extrabold">98%</div>
            </div>
            <div className="h-2.5 bg-black/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '98%' }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-white rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="px-6 pb-6">
          {/* Today's Vital Stats */}
          <div className="mb-8">
            <h3 className="text-slate-800 font-bold tracking-tight mb-4 flex items-center gap-2">
              <div className="bg-[#FF6B6B]/10 p-1.5 rounded-lg">
                <Activity className="w-4 h-4 text-[#FF6B6B]" />
              </div>
              Today's Vitals
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {todayStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white border border-slate-100 rounded-[24px] p-5 shadow-sm hover:shadow-md transition-all group overflow-hidden relative"
                  >
                    <div className={`absolute -right-4 -top-4 w-16 h-16 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500`} />
                    <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-3 shadow-sm text-white`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{stat.label}</p>
                    <h3 className="text-lg font-extrabold text-slate-800">{stat.value}</h3>
                    <div className={`mt-3 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-md inline-block`}>
                      <span className="text-[11px] font-medium text-slate-600">{stat.status}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* View Health Charts Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNavigateToHealthChart}
            className="w-full bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] text-white rounded-[24px] p-5 shadow-sm mb-8 flex items-center justify-between group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <div className="flex items-center gap-4 relative z-10">
              <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-sm border border-white/10">
                <Activity className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold tracking-tight">View Health Charts</p>
                <p className="text-[13px] font-medium text-white/80 mt-0.5">See your weekly trends</p>
              </div>
            </div>
            <div className="bg-white/20 p-2 rounded-full backdrop-blur-sm border border-white/10 relative z-10 group-hover:translate-x-1 transition-transform">
              <ChevronRight className="w-5 h-5" />
            </div>
          </motion.button>

          {/* Health Goals */}
          <div className="mb-8">
            <h3 className="text-slate-800 font-bold tracking-tight mb-4 flex items-center gap-2">
              <div className="bg-[#88BCA1]/10 p-1.5 rounded-lg">
                <TrendingUp className="w-4 h-4 text-[#88BCA1]" />
              </div>
              Today's Health Goals
            </h3>
            <div className="space-y-4">
              {healthGoals.map((goal, index) => {
                const progress = (goal.current / goal.target) * 100;
                return (
                  <div key={index} className="bg-white border border-slate-100 rounded-[24px] p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-2xl bg-slate-50 p-2.5 rounded-2xl shadow-sm">{goal.icon}</div>
                      <div className="flex-1">
                        <p className="text-slate-800 font-bold text-[15px]">{goal.goal}</p>
                        <p className="text-[12px] font-medium text-slate-500 mt-0.5">
                          {goal.current} / {goal.target}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-[#88BCA1] bg-[#88BCA1]/10 px-2 py-1 rounded-lg">{Math.round(progress)}%</p>
                      </div>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                       <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-[#88BCA1] to-[#6D9B81] rounded-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="mb-6">
            <h3 className="text-gray-800 mb-4">Recent Activities</h3>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 4 }}
                  className="bg-white rounded-[20px] p-4 shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB] p-3 rounded-xl">
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-gray-800">{activity.activity}</h4>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                        <span>⏱️ {activity.duration}</span>
                        <span>🔥 {activity.calories}</span>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{activity.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Weekly Summary */}
          <div className="bg-white rounded-[20px] p-5 shadow-md mb-6">
            <h3 className="text-gray-800 mb-4">This Week's Summary</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-xl">💪</span>
                </div>
                <p className="text-sm text-gray-500">Active Days</p>
                <p className="text-xl text-gray-800 mt-1">6/7</p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-[#5EB8F5] to-[#7EC8F7] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-xl">💧</span>
                </div>
                <p className="text-sm text-gray-500">Avg Hydration</p>
                <p className="text-xl text-gray-800 mt-1">85%</p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-[#B4A7D6] to-[#C9BFE3] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-xl">😴</span>
                </div>
                <p className="text-sm text-gray-500">Avg Sleep</p>
                <p className="text-xl text-gray-800 mt-1">7.5h</p>
              </div>
            </div>
          </div>

          {/* Health Tip */}
          <div className="bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] rounded-[20px] p-5 shadow-lg">
            <h4 className="text-gray-800 mb-2 flex items-center gap-2">
              <span className="text-2xl">💡</span>
              Health Tip of the Day
            </h4>
            <p className="text-sm text-gray-700">
              Great job staying active! Remember to drink more water after physical activities to stay hydrated.
            </p>
          </div>
        </div>

        {/* Bottom Navigation */}
        <BottomNavbar activeTab="health" onTabChange={onTabChange} />
      </div>
    </div>
  );
}
