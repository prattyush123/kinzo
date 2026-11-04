import { ArrowLeft, Activity, Heart, Droplet, Moon, TrendingUp, Footprints, Bell, Send, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ParentBottomNavbar } from '../components/ParentBottomNavbar';
import { healthData, healthTips } from '../data/davidData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';
import { Progress } from '../components/ui/progress';

interface ParentHealthPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}

export function ParentHealthPage({ onTabChange, onBack }: ParentHealthPageProps) {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [sentReminders, setSentReminders] = useState<number[]>([]);

  // Rotate health tips every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % healthTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentTip = healthTips[currentTipIndex];

  const handleSendReminder = (tipId: number, message: string) => {
    setSentReminders([...sentReminders, tipId]);
    toast.success(`📬 Reminder sent to David: "${message}"`);
    
    // Auto-remove from sent after 3 seconds
    setTimeout(() => {
      setSentReminders(sentReminders.filter(id => id !== tipId));
    }, 3000);
  };

  const healthMetrics = [
    {
      label: 'Heart Rate',
      value: healthData.heartRate.current,
      unit: 'BPM',
      status: healthData.heartRate.status,
      icon: Heart,
      color: 'from-[#FF6B6B] to-[#FF8E8E]',
      range: healthData.heartRate.range,
    },
    {
      label: 'Hydration',
      value: healthData.hydration.percentage,
      unit: '%',
      status: `${healthData.hydration.current}/${healthData.hydration.goal}ml`,
      icon: Droplet,
      color: 'from-[#5EB8F5] to-[#7EC8F7]',
      range: 'Goal: 2000ml',
    },
    {
      label: 'Sleep',
      value: Math.floor(healthData.sleep.lastNight / 60),
      unit: 'hrs',
      status: healthData.sleep.quality,
      icon: Moon,
      color: 'from-[#A8E6CF] to-[#C1EDDB]',
      range: `${Math.floor(healthData.sleep.lastNight / 60)}h ${healthData.sleep.lastNight % 60}m`,
    },
    {
      label: 'Steps',
      value: healthData.steps.current,
      unit: '',
      status: `${Math.round((healthData.steps.current / healthData.steps.goal) * 100)}% of goal`,
      icon: Footprints,
      color: 'from-[#FFD97D] to-[#FFE89D]',
      range: `Goal: ${healthData.steps.goal.toLocaleString()}`,
    },
  ];

  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pb-24">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#FF6B6B] to-[#A8E6CF] p-6">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={onBack}
                className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              <div className="flex-1">
                <h1 className="text-white">Health & Wellness</h1>
                <p className="text-white/90 text-sm mt-1">David's Health Monitoring</p>
              </div>
            </div>

            {/* Health Score */}
            <div className="bg-white/20 backdrop-blur-sm rounded-[20px] p-4 text-white">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm opacity-90">Overall Health Score</span>
                <Activity className="w-5 h-5" />
              </div>
              <div className="flex items-end gap-2">
                <span className="text-4xl">{Math.round((healthData.heartRate.current / 100) * 95)}</span>
                <span className="text-lg opacity-80 mb-1">/ 100</span>
              </div>
              <div className="mt-2 bg-white/20 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-white h-full rounded-full"
                  style={{ width: `${Math.round((healthData.heartRate.current / 100) * 95)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {/* Rotating Health Tips */}
            <div className="bg-gradient-to-br from-[#FFD97D]/20 to-[#FFD97D]/10 rounded-[20px] p-5 shadow-lg relative overflow-hidden">
              <div className="flex items-start gap-3 mb-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTip.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="flex-1"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{currentTip.icon}</span>
                      <h4 className="text-gray-800">Health Tip</h4>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">{currentTip.message}</p>
                    <button
                      onClick={() => handleSendReminder(currentTip.id, currentTip.message)}
                      disabled={sentReminders.includes(currentTip.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all ${
                        sentReminders.includes(currentTip.id)
                          ? 'bg-[#A8E6CF] text-white'
                          : 'bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white hover:shadow-md'
                      }`}
                    >
                      {sentReminders.includes(currentTip.id) ? (
                        <>
                          <Check className="w-4 h-4" />
                          Sent!
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          {currentTip.action}
                        </>
                      )}
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Tip Indicator Dots */}
              <div className="flex gap-1 justify-center mt-3">
                {healthTips.map((_, index) => (
                  <div
                    key={index}
                    className={`h-1 rounded-full transition-all ${
                      index === currentTipIndex ? 'w-6 bg-[#FFD97D]' : 'w-1 bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Health Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
              {healthMetrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-[20px] p-4 shadow-lg"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center mb-3`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-xs text-gray-500 mb-1">{metric.label}</p>
                    <p className="text-2xl text-gray-800">
                      {metric.value.toLocaleString()}
                      <span className="text-sm text-gray-500 ml-1">{metric.unit}</span>
                    </p>
                    <p className="text-xs text-gray-600 mt-2">{metric.status}</p>
                    <p className="text-xs text-gray-400 mt-1">{metric.range}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Heart Rate Chart */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#FF6B6B]" />
                Heart Rate Trend (Weekly)
              </h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={healthData.weeklyTrend.map(d => ({ ...d, heartRate: 75 + Math.random() * 10 }))}>
                    <defs>
                      <linearGradient id="heartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} domain={[60, 100]} />
                    <Tooltip />
                    <Area type="monotone" dataKey="heartRate" stroke="#FF6B6B" fillOpacity={1} fill="url(#heartGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sleep Analysis */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Moon className="w-5 h-5 text-[#A8E6CF]" />
                Sleep Analysis
              </h3>
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={healthData.weeklyTrend}>
                    <defs>
                      <linearGradient id="sleepGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#A8E6CF" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#A8E6CF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="sleep" stroke="#A8E6CF" fillOpacity={1} fill="url(#sleepGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#A8E6CF]/10 p-3 rounded-xl text-center">
                  <p className="text-xl text-gray-800">{Math.floor(healthData.sleep.lastNight / 60)}h {healthData.sleep.lastNight % 60}m</p>
                  <p className="text-xs text-gray-600 mt-1">Last Night</p>
                </div>
                <div className="bg-[#A8E6CF]/10 p-3 rounded-xl text-center">
                  <p className="text-xl text-gray-800">7.8h</p>
                  <p className="text-xs text-gray-600 mt-1">Avg This Week</p>
                </div>
                <div className="bg-[#A8E6CF]/10 p-3 rounded-xl text-center">
                  <p className="text-xl text-gray-800">Good</p>
                  <p className="text-xs text-gray-600 mt-1">Quality</p>
                </div>
              </div>
            </div>

            {/* Activity & Steps */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Footprints className="w-5 h-5 text-[#FFD97D]" />
                Daily Activity
              </h3>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Steps Today</span>
                  <span className="text-sm text-gray-800">
                    {healthData.steps.current.toLocaleString()} / {healthData.steps.goal.toLocaleString()}
                  </span>
                </div>
                <Progress value={(healthData.steps.current / healthData.steps.goal) * 100} className="mb-2" />
                <p className="text-xs text-gray-500">
                  {healthData.steps.goal - healthData.steps.current > 0 
                    ? `${(healthData.steps.goal - healthData.steps.current).toLocaleString()} more steps to reach goal`
                    : 'Goal achieved! 🎉'
                  }
                </p>
              </div>

              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={healthData.weeklyTrend}>
                    <defs>
                      <linearGradient id="stepsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FFD97D" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#FFD97D" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="steps" stroke="#FFD97D" fillOpacity={1} fill="url(#stepsGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Stress Index */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4">Stress Index</h3>
              
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-3xl text-gray-800">{healthData.stressIndex.level}%</p>
                  <p className="text-sm text-gray-600 mt-1">{healthData.stressIndex.status} Stress</p>
                </div>
                <div className="w-20 h-20 rounded-full border-8 border-[#A8E6CF] flex items-center justify-center">
                  <span className="text-xl">😌</span>
                </div>
              </div>

              <Progress value={healthData.stressIndex.level} className="mb-2" style={{ backgroundColor: `${healthData.stressIndex.color}20` }} />

              <div className="h-32 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={healthData.weeklyTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="stress" stroke={healthData.stressIndex.color} strokeWidth={2} dot={{ fill: healthData.stressIndex.color }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-[#5EB8F5]/10 to-[#A8E6CF]/10 rounded-[20px] p-5">
              <h4 className="text-gray-800 mb-3">Quick Health Actions</h4>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => toast.success('💧 Water reminder sent to David!')}
                  className="bg-white p-3 rounded-xl text-left hover:shadow-md transition-all"
                >
                  <Droplet className="w-5 h-5 text-[#5EB8F5] mb-1" />
                  <p className="text-xs text-gray-700">Send Water Reminder</p>
                </button>
                <button
                  onClick={() => toast.success('🧘 Break reminder sent to David!')}
                  className="bg-white p-3 rounded-xl text-left hover:shadow-md transition-all"
                >
                  <Activity className="w-5 h-5 text-[#A8E6CF] mb-1" />
                  <p className="text-xs text-gray-700">Suggest Break</p>
                </button>
                <button
                  onClick={() => toast.success('🛌 Bedtime reminder scheduled!')}
                  className="bg-white p-3 rounded-xl text-left hover:shadow-md transition-all"
                >
                  <Moon className="w-5 h-5 text-[#B4A7D6] mb-1" />
                  <p className="text-xs text-gray-700">Set Bedtime Alert</p>
                </button>
                <button
                  onClick={() => toast.success('🚶 Step challenge sent to David!')}
                  className="bg-white p-3 rounded-xl text-left hover:shadow-md transition-all"
                >
                  <Footprints className="w-5 h-5 text-[#FFD97D] mb-1" />
                  <p className="text-xs text-gray-700">Challenge Steps</p>
                </button>
              </div>
            </div>

            {/* Health Summary */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-3">Weekly Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#A8E6CF] rounded-full" />
                    <span className="text-sm text-gray-700">Sleep Goal Met</span>
                  </div>
                  <span className="text-sm text-gray-800">6/7 days</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#5EB8F5] rounded-full" />
                    <span className="text-sm text-gray-700">Hydration Goal Met</span>
                  </div>
                  <span className="text-sm text-gray-800">5/7 days</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#FFD97D] rounded-full" />
                    <span className="text-sm text-gray-700">Step Goal Met</span>
                  </div>
                  <span className="text-sm text-gray-800">4/7 days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <ParentBottomNavbar activeTab="parent-health" onTabChange={onTabChange} />
        </div>
      </div>
    </>
  );
}
