import { accountStore } from "../../auth/account";
import { Settings, Flame, Star, Sparkles, Hash, Copy } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase/client';
import { toast } from 'sonner';

const motivationalQuotes = [
  { quote: "Success is the sum of small efforts repeated daily", emoji: "💪" },
  { quote: "Every expert was once a beginner", emoji: "🌱" },
  { quote: "The future belongs to those who believe in their dreams", emoji: "✨" },
  { quote: "Small steps lead to big achievements", emoji: "🚀" },
  { quote: "Learning is a treasure that follows you everywhere", emoji: "📚" },
  { quote: "Believe in yourself and you're halfway there", emoji: "⭐" },
  { quote: "Your potential is endless", emoji: "🌟" },
];

export function GreetingBanner({ userName = "David" }: { userName?: string | null }) {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';
  const emoji = currentHour < 12 ? '🌅' : currentHour < 18 ? '☀️' : '🌙';
  
  // Daily quote based on the day of the year
  const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const dailyQuote = motivationalQuotes[dayOfYear % motivationalQuotes.length];
  
  const [focusPoints, setFocusPoints] = useState(120);
  const [uniqueCode, setUniqueCode] = useState<string | null>(null);

  useEffect(() => {
    const fetchCode = async () => {
      try {
        const storedUser = accountStore.getItem("kinzo_current_user");
        if (!storedUser) return;
        const user = JSON.parse(storedUser);
        if (!user.id || user.role !== 'child') return;

        const { data } = await supabase.from('profiles').select('unique_code').eq('id', user.id).single();
        if (data?.unique_code) {
          setUniqueCode(data.unique_code);
        } else {
          // Generate if legacy user without code
          const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
          let code = '';
          for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
          
          await supabase.from('profiles').update({ unique_code: code }).eq('id', user.id);
          setUniqueCode(code);
        }
      } catch (e) {
        console.log("Profile code generation unavailable");
      }
    };
    fetchCode();
  }, []);

  const copyCode = () => {
    if (uniqueCode) {
      navigator.clipboard.writeText(uniqueCode).then(() => {
        toast.success("Unique code copied!");
      }).catch(() => {
        toast.error("Failed to copy code");
      });
    }
  };

  return (
    <div className="relative overflow-hidden bg-white border border-slate-100 rounded-[32px] p-6 shadow-sm mb-8">
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-gradient-to-br from-[#4CA1D9]/20 to-[#88BCA1]/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-gradient-to-tr from-[#3A86FF]/10 to-[#A7C7A9]/10 rounded-full blur-2xl" />
      
      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#4CA1D9] to-[#88BCA1] rounded-full blur opacity-40 animate-pulse"></div>
            <Avatar className="h-16 w-16 border-[3px] border-white shadow-md relative z-10">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=David&backgroundColor=e3f2fd" />
              <AvatarFallback>DJ</AvatarFallback>
            </Avatar>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-br from-[#1A365D] to-[#2B5B84] bg-clip-text text-transparent">
              {greeting}, {userName || "David"}! {emoji}
            </h1>
            <p className="text-slate-500 text-sm font-medium mt-0.5">Ready for an amazing day?</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          {/* Focus Points Display */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#FFF9E6] to-[#FFF3C2] border border-[#FFD166]/30 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-[#F5B041]" />
            <span className="text-[#B37700] font-bold text-sm tracking-wide">{focusPoints} FP</span>
          </motion.div>
          <button className="bg-slate-50 hover:bg-slate-100 p-2 rounded-full transition-all duration-300 active:scale-95 text-slate-400">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Daily Motivation Quote */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-50/80 backdrop-blur-sm border border-slate-100/50 rounded-2xl p-4 mb-5 flex flex-col gap-3"
      >
        {uniqueCode && (
          <div className="flex items-center justify-between bg-indigo-50 border border-indigo-100 rounded-xl p-3 shadow-sm mb-1">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 p-2 rounded-lg">
                <Hash className="w-4 h-4 text-indigo-600" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Your Unique Code</p>
                <p className="text-sm font-extrabold text-indigo-900 font-mono tracking-widest">{uniqueCode}</p>
              </div>
            </div>
            <button 
              onClick={copyCode}
              className="p-2 bg-white hover:bg-indigo-50 rounded-lg shadow-sm border border-indigo-100 transition-colors text-indigo-600"
              title="Copy unique code"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        )}
        <div className="flex items-start gap-3">
          <span className="text-2xl mt-0.5 drop-shadow-sm">{dailyQuote.emoji}</span>
          <p className="text-[13px] font-medium text-slate-600 leading-relaxed pt-1">"{dailyQuote.quote}"</p>
        </div>
      </motion.div>

      {/* Streak & Level Display */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-[#4CA1D9]/10 to-[#3A86FF]/5 border border-[#4CA1D9]/20 rounded-[20px] p-4 flex items-center gap-3 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/40 group-hover:bg-transparent transition-colors duration-300" />
          <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="bg-white p-2.5 rounded-2xl shadow-sm relative z-10"
          >
            <Flame className="w-5 h-5 text-[#FF6B6B]" />
          </motion.div>
          <div className="relative z-10">
            <p className="text-[11px] font-bold text-[#4CA1D9] uppercase tracking-wider mb-0.5">Learning Streak</p>
            <h3 className="text-lg font-extrabold text-[#1A365D]">7 Days</h3>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-[#88BCA1]/10 to-[#A7C7A9]/5 border border-[#88BCA1]/20 rounded-[20px] p-4 flex items-center gap-3 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/40 group-hover:bg-transparent transition-colors duration-300" />
          <div className="bg-white p-2.5 rounded-2xl shadow-sm relative z-10">
            <Star className="w-5 h-5 text-[#F5B041]" />
          </div>
          <div className="relative z-10">
            <p className="text-[11px] font-bold text-[#6D9B81] uppercase tracking-wider mb-0.5">Current Level</p>
            <h3 className="text-lg font-extrabold text-[#1A365D]">Level 3</h3>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
