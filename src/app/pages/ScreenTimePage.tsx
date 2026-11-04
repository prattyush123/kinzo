import { PageLayout } from '../components/PageLayout';
import { Timer, Play, Pause, Award, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { toast } from 'sonner';

interface ScreenTimePageProps {
  onBack: () => void;
}

export function ScreenTimePage({ onBack }: ScreenTimePageProps) {
  const [focusModeActive, setFocusModeActive] = useState(false);
  const [focusTimeSeconds, setFocusTimeSeconds] = useState(0);
  const [entertainmentTimeLeft, setEntertainmentTimeLeft] = useState(45 * 60); // 45 mins in seconds

  useEffect(() => {
    // Load state from Supabase KV
    const loadState = async () => {
      try {
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ action: 'get', key: 'screen_time_state' })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.value) {
            setFocusModeActive(data.value.focusModeActive || false);
            setFocusTimeSeconds(data.value.focusTimeSeconds || 0);
            if (data.value.entertainmentTimeLeft !== undefined) {
              setEntertainmentTimeLeft(data.value.entertainmentTimeLeft);
            }
          }
        }
      } catch (err) {
        console.log('Using local screen time state');
      }
    };
    loadState();
  }, []);

  const saveState = async (newState: any) => {
    try {
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          action: 'set',
          key: 'screen_time_state',
          value: newState
        })
      });
    } catch (err) {
      console.log('State saved locally only');
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (focusModeActive) {
      interval = setInterval(() => {
        setFocusTimeSeconds(prev => {
          const newTime = prev + 1;
          if (newTime % 10 === 0) { // Save every 10 seconds to avoid spamming
            saveState({ focusModeActive: true, focusTimeSeconds: newTime, entertainmentTimeLeft });
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [focusModeActive, entertainmentTimeLeft]);

  // Entertainment Timer (decreases when focus mode is off and user is active)
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!focusModeActive && entertainmentTimeLeft > 0) {
      interval = setInterval(() => {
        setEntertainmentTimeLeft(prev => {
          const newTime = Math.max(0, prev - 1);
          if (newTime % 10 === 0) {
            saveState({ focusModeActive: false, focusTimeSeconds, entertainmentTimeLeft: newTime });
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [focusModeActive, entertainmentTimeLeft, focusTimeSeconds]);

  const toggleFocusMode = () => {
    const newState = !focusModeActive;
    setFocusModeActive(newState);
    if (newState) {
      toast.success('Focus Mode activated! Blocked all entertainment apps.');
    } else {
      toast.info('Focus Mode paused.');
    }
    saveState({ focusModeActive: newState, focusTimeSeconds, entertainmentTimeLeft });
  };

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`;
    }
    return `${minutes}m ${seconds}s`;
  };

  const entertainmentPercentage = Math.round((entertainmentTimeLeft / (45 * 60)) * 100);

  const screenTimeData = [
    { day: 'Mon', entertainment: 45, educational: 90, color: '#5EB8F5' },
    { day: 'Tue', entertainment: 30, educational: 120, color: '#A8E6CF' },
    { day: 'Wed', entertainment: 60, educational: 75, color: '#FFD97D' },
    { day: 'Thu', entertainment: 40, educational: 100, color: '#5EB8F5' },
    { day: 'Fri', entertainment: 50, educational: 80, color: '#A8E6CF' },
    { day: 'Sat', entertainment: 70, educational: 60, color: '#FF6B6B' },
    { day: 'Sun', entertainment: 45, educational: 95, color: '#A8E6CF' },
  ];

  const apps = [
    { name: 'Educational Games', time: '45 min', icon: '🎮', color: 'from-[#A8E6CF] to-[#C1EDDB]' },
    { name: 'Learning Videos', time: '30 min', icon: '📺', color: 'from-[#5EB8F5] to-[#7EC8F7]' },
    { name: 'Reading Apps', time: '20 min', icon: '📚', color: 'from-[#FFD97D] to-[#FFE29E]' },
    { name: 'Entertainment', time: '45 min', icon: '🎬', color: 'from-[#FF6B6B] to-[#FF8E8E]' },
  ];

  return (
    <PageLayout title="Screen Time Overview" onBack={onBack}>
      {/* Screen Time Remaining */}
      <div className="bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] rounded-[20px] p-6 shadow-lg mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-700">Entertainment Time Left</p>
            <h2 className="text-gray-800 mt-1">{formatTime(entertainmentTimeLeft)}</h2>
          </div>
          <div className="relative w-20 h-20">
            <svg className="transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#FF6B6B"
                strokeWidth="8"
                strokeDasharray={`${(entertainmentPercentage / 100) * 251.2} 251.2`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-gray-800 text-sm font-bold">{entertainmentPercentage}%</span>
            </div>
          </div>
        </div>
        <div className="h-3 bg-white/30 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${entertainmentPercentage}%` }}
            className="h-full bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] rounded-full transition-all duration-1000"
          />
        </div>
      </div>

      {/* Focus Mode */}
      <motion.div
        whileTap={{ scale: 0.98 }}
        className={`rounded-[20px] p-6 shadow-lg mb-6 transition-all duration-300 ${
          focusModeActive
            ? 'bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB]'
            : 'bg-white'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={focusModeActive ? 'text-gray-800' : 'text-gray-800'}>Focus Mode</h3>
            <p className={`text-sm mt-1 ${focusModeActive ? 'text-gray-700' : 'text-gray-500'}`}>
              {focusModeActive ? `Active - Focus Time: ${formatTime(focusTimeSeconds)}` : 'Block distractions & earn points'}
            </p>
          </div>
          {focusModeActive ? (
            <Pause className="w-8 h-8 text-gray-800" />
          ) : (
            <Play className="w-8 h-8 text-[#5EB8F5]" />
          )}
        </div>
        <button
          onClick={toggleFocusMode}
          className={`w-full py-3 rounded-xl transition-all duration-300 font-bold ${
            focusModeActive
              ? 'bg-white text-gray-800'
              : 'bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white shadow-md'
          }`}
        >
          {focusModeActive ? 'Stop Focus Mode' : 'Start Focus Mode'}
        </button>
        {focusModeActive && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 bg-white/50 rounded-xl p-3 text-center"
          >
            <p className="text-sm text-gray-700">+{Math.floor(focusTimeSeconds / 600) * 5} points earned so far 🏆</p>
          </motion.div>
        )}
      </motion.div>

      {/* App Usage Today */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4 flex items-center gap-2">
          <Timer className="w-5 h-5 text-[#5EB8F5]" />
          Today's App Usage
        </h3>
        <div className="space-y-3">
          {apps.map((app, index) => (
            <motion.div
              key={index}
              whileHover={{ x: 4 }}
              className="bg-white rounded-[20px] p-4 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`text-2xl bg-gradient-to-br ${app.color} p-3 rounded-xl`}>
                    {app.icon}
                  </div>
                  <div>
                    <p className="text-gray-800">{app.name}</p>
                    <p className="text-sm text-gray-500">{app.time} today</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Weekly Summary */}
      <div className="bg-white rounded-[20px] p-5 shadow-lg mb-6">
        <h3 className="text-gray-800 mb-4">This Week's Balance</h3>
        <div className="space-y-3">
          {screenTimeData.map((day, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="text-sm text-gray-600 w-10">{day.day}</span>
              <div className="flex-1 flex gap-1">
                <div
                  className="bg-[#A8E6CF] h-6 rounded-lg flex items-center justify-center"
                  style={{ width: `${(day.educational / 180) * 100}%` }}
                >
                  {day.educational > 60 && (
                    <span className="text-xs text-white">{day.educational}m</span>
                  )}
                </div>
                <div
                  className="bg-[#FF6B6B] h-6 rounded-lg flex items-center justify-center"
                  style={{ width: `${(day.entertainment / 180) * 100}%` }}
                >
                  {day.entertainment > 30 && (
                    <span className="text-xs text-white">{day.entertainment}m</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#A8E6CF]" />
            <span className="text-xs text-gray-600">Educational</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FF6B6B]" />
            <span className="text-xs text-gray-600">Entertainment</span>
          </div>
        </div>
      </div>

      {/* Achievement */}
      <div className="bg-gradient-to-br from-[#5EB8F5] to-[#A8E6CF] rounded-[20px] p-5 shadow-lg">
        <div className="flex items-center gap-3 text-white">
          <Award className="w-10 h-10" />
          <div>
            <h4>Great Balance! 🎉</h4>
            <p className="text-sm opacity-90 mt-1">You're using 70% educational content</p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
