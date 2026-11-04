import { Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface HealthChartCardProps {
  onClick?: () => void;
}

export function HealthChartCard({ onClick }: HealthChartCardProps) {
  const data = [
    { day: 'Mon', heartRate: 70, sleep: 7, hydration: 75 },
    { day: 'Tue', heartRate: 72, sleep: 7.5, hydration: 80 },
    { day: 'Wed', heartRate: 68, sleep: 8, hydration: 85 },
    { day: 'Thu', heartRate: 71, sleep: 7.2, hydration: 78 },
    { day: 'Fri', heartRate: 73, sleep: 7.5, hydration: 82 },
    { day: 'Sat', heartRate: 69, sleep: 8.5, hydration: 88 },
    { day: 'Sun', heartRate: 72, sleep: 7.5, hydration: 80 },
  ];

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white border border-slate-100 rounded-[28px] p-5 shadow-sm transition-all duration-300 cursor-pointer relative overflow-hidden group"
    >
      <div className="absolute -left-6 -top-6 w-24 h-24 bg-[#FF6B6B]/5 rounded-full blur-2xl group-hover:bg-[#FF6B6B]/10 transition-colors duration-500" />
      
      <div className="flex items-center gap-3 mb-5 relative z-10">
        <div className="bg-gradient-to-br from-[#FF6B6B] to-[#FF8E8E] p-2.5 rounded-2xl shadow-sm text-white">
          <Activity className="w-5 h-5" />
        </div>
        <h3 className="text-slate-800 font-bold tracking-tight">Health Chart</h3>
      </div>
      <div className="relative z-10">
        <ResponsiveContainer width="100%" height={140}>
        <LineChart data={data} key="health-card-line-chart">
          <XAxis key="xaxis" dataKey="day" tick={{ fontSize: 10 }} stroke="#9CA3AF" />
          <YAxis key="yaxis" hide />
          <Tooltip key="tooltip"
            contentStyle={{ 
              backgroundColor: 'white', 
              border: 'none', 
              borderRadius: '12px', 
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
            }}
          />
          <Line key="heartRate-line" type="monotone" dataKey="heartRate" stroke="#FF6B6B" strokeWidth={2} dot={{ r: 3 }} />
          <Line key="sleep-line" type="monotone" dataKey="sleep" stroke="#A8E6CF" strokeWidth={2} dot={{ r: 3 }} />
          <Line key="hydration-line" type="monotone" dataKey="hydration" stroke="#5EB8F5" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
