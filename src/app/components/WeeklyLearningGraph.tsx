import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Calendar, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const weeklyData = [
  { day: 'Mon', minutes: 45, xp: 120 },
  { day: 'Tue', minutes: 60, xp: 180 },
  { day: 'Wed', minutes: 30, xp: 90 },
  { day: 'Thu', minutes: 75, xp: 220 },
  { day: 'Fri', minutes: 50, xp: 150 },
  { day: 'Sat', minutes: 90, xp: 280 },
  { day: 'Sun', minutes: 40, xp: 110 },
];

const monthlyData = [
  { week: 'Week 1', minutes: 280, xp: 850 },
  { week: 'Week 2', minutes: 320, xp: 960 },
  { week: 'Week 3', minutes: 295, xp: 890 },
  { week: 'Week 4', minutes: 350, xp: 1050 },
];

export function WeeklyLearningGraph() {
  const [viewMode, setViewMode] = useState<'weekly' | 'monthly'>('weekly');
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');

  const data = viewMode === 'weekly' ? weeklyData : monthlyData;
  const totalMinutes = data.reduce((acc, item) => acc + item.minutes, 0);
  const avgMinutes = Math.round(totalMinutes / data.length);

  return (
    <div className="bg-white rounded-[20px] p-5 shadow-lg mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-gray-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#5EB8F5]" />
            Learning Activity
          </h3>
          <p className="text-xs text-gray-500 mt-1">Track your consistency</p>
        </div>

        {/* View Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('weekly')}
            className={`px-3 py-1 rounded-lg text-xs transition-all ${
              viewMode === 'weekly'
                ? 'bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setViewMode('monthly')}
            className={`px-3 py-1 rounded-lg text-xs transition-all ${
              viewMode === 'monthly'
                ? 'bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            Month
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gradient-to-br from-[#5EB8F5]/10 to-[#A8E6CF]/10 rounded-xl p-3">
          <p className="text-xs text-gray-500">Total Minutes</p>
          <h4 className="text-gray-800 mt-1">{totalMinutes} min</h4>
        </div>
        <div className="bg-gradient-to-br from-[#FFD97D]/10 to-[#FFE29E]/10 rounded-xl p-3">
          <p className="text-xs text-gray-500">Daily Average</p>
          <h4 className="text-gray-800 mt-1">{avgMinutes} min</h4>
        </div>
      </div>

      {/* Chart Type Toggle */}
      <div className="flex justify-center gap-2 mb-4">
        <button
          onClick={() => setChartType('bar')}
          className={`px-3 py-1 rounded-lg text-xs ${
            chartType === 'bar' ? 'bg-[#5EB8F5]/20 text-[#5EB8F5]' : 'text-gray-400'
          }`}
        >
          📊 Bar
        </button>
        <button
          onClick={() => setChartType('line')}
          className={`px-3 py-1 rounded-lg text-xs ${
            chartType === 'line' ? 'bg-[#5EB8F5]/20 text-[#5EB8F5]' : 'text-gray-400'
          }`}
        >
          📈 Line
        </button>
      </div>

      {/* Chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={data} key={`bar-${viewMode}`} accessibilityLayer>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                key="xaxis"
                dataKey={viewMode === 'weekly' ? 'day' : 'week'} 
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis 
                key="yaxis"
                tick={{ fill: '#6B7280', fontSize: 12 }}
                label={{ value: 'Minutes', angle: -90, position: 'insideLeft', style: { fontSize: 12 } }}
              />
              <Tooltip 
                key="tooltip"
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #E5E7EB', 
                  borderRadius: '12px',
                  fontSize: '12px'
                }}
              />
              <Bar 
                key="bar"
                dataKey="minutes" 
                fill="url(#colorGradient)" 
                radius={[10, 10, 0, 0]}
              />
              <defs key="defs">
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5EB8F5" />
                  <stop offset="100%" stopColor="#A8E6CF" />
                </linearGradient>
              </defs>
            </BarChart>
          ) : (
            <LineChart data={data} key={`line-${viewMode}`} accessibilityLayer>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                key="xaxis"
                dataKey={viewMode === 'weekly' ? 'day' : 'week'} 
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis 
                key="yaxis"
                tick={{ fill: '#6B7280', fontSize: 12 }}
                label={{ value: 'Minutes', angle: -90, position: 'insideLeft', style: { fontSize: 12 } }}
              />
              <Tooltip 
                key="tooltip"
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #E5E7EB', 
                  borderRadius: '12px',
                  fontSize: '12px'
                }}
              />
              <Line 
                key="line"
                type="monotone" 
                dataKey="minutes" 
                stroke="#5EB8F5" 
                strokeWidth={3}
                dot={{ fill: '#5EB8F5', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Insight */}
      <div className="mt-4 bg-gradient-to-r from-[#A8E6CF]/10 to-[#C1EDDB]/10 rounded-xl p-3 flex items-start gap-2">
        <TrendingUp className="w-4 h-4 text-[#A8E6CF] mt-0.5" />
        <div>
          <p className="text-xs text-gray-700">
            <span className="text-[#A8E6CF]">Great progress!</span> You've been consistent this {viewMode === 'weekly' ? 'week' : 'month'}. 
            Keep studying to maintain your streak!
          </p>
        </div>
      </div>
    </div>
  );
}
