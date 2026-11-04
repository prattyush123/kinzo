import { PageLayout } from '../components/PageLayout';
import { Activity, Heart, Droplet, Moon, Wind, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface HealthChartPageProps {
  onBack: () => void;
}

export function HealthChartPage({ onBack }: HealthChartPageProps) {
  const weekData = [
    { day: 'Mon', heartRate: 70, sleep: 7, hydration: 75, spo2: 97 },
    { day: 'Tue', heartRate: 72, sleep: 7.5, hydration: 80, spo2: 98 },
    { day: 'Wed', heartRate: 68, sleep: 8, hydration: 85, spo2: 99 },
    { day: 'Thu', heartRate: 71, sleep: 7.2, hydration: 78, spo2: 98 },
    { day: 'Fri', heartRate: 73, sleep: 7.5, hydration: 82, spo2: 97 },
    { day: 'Sat', heartRate: 69, sleep: 8.5, hydration: 88, spo2: 99 },
    { day: 'Sun', heartRate: 72, sleep: 7.5, hydration: 80, spo2: 98 },
  ];

  const healthMetrics = [
    {
      label: 'Heart Rate',
      value: '72 bpm',
      icon: Heart,
      color: 'from-[#FF6B6B] to-[#FF8E8E]',
      status: 'Normal',
      tip: 'Your heart rate is healthy!',
    },
    {
      label: 'Hydration',
      value: '80%',
      icon: Droplet,
      color: 'from-[#5EB8F5] to-[#7EC8F7]',
      status: 'Good',
      tip: 'Drink 2 more glasses today',
    },
    {
      label: 'Sleep',
      value: '7.5 hrs',
      icon: Moon,
      color: 'from-[#B4A7D6] to-[#C9BFE3]',
      status: 'Great',
      tip: 'Perfect sleep duration!',
    },
    {
      label: 'SpO₂',
      value: '98%',
      icon: Wind,
      color: 'from-[#A8E6CF] to-[#C1EDDB]',
      status: 'Excellent',
      tip: 'Oxygen levels are perfect',
    },
  ];

  return (
    <PageLayout title="Health Overview" onBack={onBack}>
      {/* Current Health Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {healthMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className={`bg-gradient-to-br ${metric.color} rounded-[20px] p-4 shadow-lg text-white`}
            >
              <Icon className="w-6 h-6 mb-2" />
              <p className="text-sm opacity-90">{metric.label}</p>
              <h3 className="mt-1">{metric.value}</h3>
              <div className="mt-2 bg-white/20 px-2 py-1 rounded-lg inline-block">
                <span className="text-xs">{metric.status}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Heart Rate Chart */}
      <div className="bg-white rounded-[20px] p-5 shadow-lg mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-800 flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#FF6B6B]" />
            Heart Rate Trend
          </h3>
          <span className="text-xs text-gray-500">Last 7 Days</span>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={weekData} key="heart-area-chart">
            <defs key="defs-heart">
              <linearGradient id="heartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis key="xaxis-heart" dataKey="day" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
            <YAxis key="yaxis-heart" domain={[60, 80]} hide />
            <Tooltip key="tooltip-heart"
              contentStyle={{
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Area key="area-heart"
              type="monotone"
              dataKey="heartRate"
              stroke="#FF6B6B"
              strokeWidth={3}
              fill="url(#heartGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Sleep Chart */}
      <div className="bg-white rounded-[20px] p-5 shadow-lg mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-800 flex items-center gap-2">
            <Moon className="w-5 h-5 text-[#B4A7D6]" />
            Sleep Pattern
          </h3>
          <span className="text-xs text-gray-500">Last 7 Days</span>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={weekData} key="sleep-area-chart">
            <defs key="defs-sleep">
              <linearGradient id="sleepGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#B4A7D6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#B4A7D6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis key="xaxis-sleep" dataKey="day" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
            <YAxis key="yaxis-sleep" domain={[6, 9]} hide />
            <Tooltip key="tooltip-sleep"
              contentStyle={{
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Area key="area-sleep"
              type="monotone"
              dataKey="sleep"
              stroke="#B4A7D6"
              strokeWidth={3}
              fill="url(#sleepGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Hydration Chart */}
      <div className="bg-white rounded-[20px] p-5 shadow-lg mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-800 flex items-center gap-2">
            <Droplet className="w-5 h-5 text-[#5EB8F5]" />
            Hydration Level
          </h3>
          <span className="text-xs text-gray-500">Last 7 Days</span>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={weekData} key="hydration-area-chart">
            <defs key="defs-hydration">
              <linearGradient id="hydrationGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#5EB8F5" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#5EB8F5" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis key="xaxis-hydration" dataKey="day" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
            <YAxis key="yaxis-hydration" domain={[70, 90]} hide />
            <Tooltip key="tooltip-hydration"
              contentStyle={{
                backgroundColor: 'white',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
            />
            <Area key="area-hydration"
              type="monotone"
              dataKey="hydration"
              stroke="#5EB8F5"
              strokeWidth={3}
              fill="url(#hydrationGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Health Tips */}
      <div className="space-y-3 mb-6">
        <h3 className="text-gray-800 flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#A8E6CF]" />
          Health Tips
        </h3>
        {healthMetrics.map((metric, index) => (
          <motion.div
            key={index}
            whileHover={{ x: 4 }}
            className="bg-white rounded-[20px] p-4 shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className={`bg-gradient-to-br ${metric.color} p-2 rounded-xl`}>
                <metric.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-gray-800">{metric.label}</p>
                <p className="text-xs text-gray-500 mt-1">{metric.tip}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Weekly Summary */}
      <div className="bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB] rounded-[20px] p-5 shadow-lg">
        <div className="flex items-center gap-3 text-white">
          <TrendingUp className="w-10 h-10" />
          <div>
            <h4>Excellent Health This Week! 🌟</h4>
            <p className="text-sm opacity-90 mt-1">All metrics are in healthy ranges</p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
