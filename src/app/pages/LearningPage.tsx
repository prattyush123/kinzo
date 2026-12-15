import {localDate} from "../data/academic.mjs";
import {write} from "../../auth/account";
import {FamilyLearning} from "../components/FamilyLearning";
import {accountStore} from "../../auth/account";
import {shareLearning} from "../../auth/family";
import { GraduationCap, Award, Target, TrendingUp, BookOpen, ChevronRight, Brain, Play, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { BottomNavbar } from '../components/BottomNavbar';
import { LearningStreakCard } from '../components/LearningStreakCard';
import { WeeklyLearningGraph } from '../components/WeeklyLearningGraph';
import { SkillRadarChart } from '../components/SkillRadarChart';
import { ReflectionFeedback } from '../components/ReflectionFeedback';
import { Leaderboard } from '../components/Leaderboard';
import { DailyReflectionPrompt } from '../components/DailyReflectionPrompt';
import { useLearning } from '../contexts/LearningContext';

interface LearningPageProps {
  onTabChange: (tab: string) => void;
  onNavigateToDreamToSkill: () => void;
  onNavigateToSubject?: (subjectId: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function LearningPage({ onTabChange, onNavigateToDreamToSkill, onNavigateToSubject }: LearningPageProps) {
  const { subjects, loading } = useLearning();
  const completed=subjects.flatMap(s=>s.courses.flatMap(c=>c.lessons)).filter(l=>l.completed);
  const days=new Set(completed.filter(l=>l.completedAt).map(l=>localDate(new Date(l.completedAt!))));
  const cursor=new Date();
  if(!days.has(localDate(cursor)))cursor.setDate(cursor.getDate()-1);
  let streak=0;
  while(days.has(localDate(cursor))){streak++;cursor.setDate(cursor.getDate()-1)}
  const xp=completed.length*10;
  const trophies=subjects.filter(s=>s.totalProgress===100);
  const [showReflection, setShowReflection] = useState(false);
  const [hoveredSubject, setHoveredSubject] = useState<string | null>(null);

  const currentlyWorkingOn = subjects
    .filter(subject => subject.totalProgress > 0 && subject.totalProgress < 100)
    .slice(0, 2)
    .map(subject => {
      const activeCourse = subject.courses.find(c => c.progress > 0 && c.progress < 100);
      return {
        id: subject.id,
        skill: subject.name,
        module: activeCourse?.title || 'Getting Started',
        progress: subject.totalProgress,
        color: subject.color,
        icon: subject.icon,
      };
    });

  const handleSubjectClick = (subjectId: string) => {
    if (onNavigateToSubject) {
      onNavigateToSubject(subjectId);
    }
  };

  const handleReflectionSubmit = async (mood:string,note:string) => {
    const feedback=[mood,note.trim()].filter(Boolean).join(" · ");
    try{await write("learning-reflection",feedback);await shareLearning(subjects)}catch{window.alert("Reflection could not sync. Retry when connected.");return false}
    return true;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 relative overflow-hidden">
      {/* Animated Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-gradient-to-br from-[#4CA1D9]/20 to-[#88BCA1]/20 rounded-full blur-3xl opacity-60 mix-blend-multiply animate-blob" />
      <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-gradient-to-bl from-[#FFD97D]/20 to-[#FF6B6B]/20 rounded-full blur-3xl opacity-60 mix-blend-multiply animate-blob animation-delay-2000" />
      
      <div className="max-w-lg mx-auto relative z-10">
        {/* Dynamic Header */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative overflow-hidden bg-white/60 backdrop-blur-xl border-b border-white/40 p-8 pb-10 rounded-b-[40px] shadow-lg mb-6"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4CA1D9]/10 to-[#88BCA1]/10" />
          
          <div className="relative z-10 flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <motion.div 
                whileHover={{ rotate: 180, scale: 1.1 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="bg-white p-3.5 rounded-2xl shadow-[0_8px_30px_rgba(76,161,217,0.2)] border border-slate-100"
              >
                <GraduationCap className="w-8 h-8 text-[#4CA1D9]" />
              </motion.div>
              <div>
                <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Learning Hub</h1>
                <p className="text-sm text-slate-500 font-medium mt-0.5">Level up your skills</p>
              </div>
            </div>
            
            {/* Interactive Reflection Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowReflection(true)}
              className="relative group bg-white p-3.5 rounded-full shadow-[0_8px_30px_rgba(136,188,161,0.2)] border border-slate-100"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-[#88BCA1]/20 rounded-full blur-md"
              />
              <Brain className="w-5 h-5 text-[#88BCA1] relative z-10 group-hover:text-[#4CA1D9] transition-colors" />
            </motion.button>
          </div>
          
          {/* Interactive Stats Summary */}
          <div className="relative z-10 grid grid-cols-3 gap-4">
            {[
              { label: 'Subjects', value: subjects.length, color: 'text-[#4CA1D9]' },
              { label: 'Trophies', value: trophies.length, color: 'text-[#88BCA1]' },
              { label: 'Total XP', value: xp, color: 'text-[#FFD166]' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5, scale: 1.05 }}
                className="bg-white/80 backdrop-blur-md border border-white rounded-2xl p-4 text-center shadow-sm cursor-pointer group"
              >
                <motion.p 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className={`text-3xl font-extrabold ${stat.color}`}
                >
                  {stat.value}
                </motion.p>
                <p className="text-[11px] uppercase tracking-wider font-bold mt-1 text-slate-400 group-hover:text-slate-600 transition-colors">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="px-6 pb-6 space-y-8"
        >
          <FamilyLearning/>
          {/* Learning Streak Component container style enhancement */}
          <motion.div variants={itemVariants} className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFD166]/20 to-[#FF6B6B]/20 rounded-[32px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <LearningStreakCard 
              streakDays={streak}
              totalXP={xp}
              currentLevel={Math.floor(xp/200)+1}
              xpToNextLevel={200}
              currentXP={xp%200}
            />
          </motion.div>

          {/* Currently Working On Section */}
          {currentlyWorkingOn.length > 0 && (
            <motion.div variants={itemVariants}>
              <h3 className="text-slate-800 font-extrabold tracking-tight mb-4 flex items-center gap-2 text-lg">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="bg-gradient-to-br from-[#4CA1D9] to-[#3A86FF] p-1.5 rounded-xl shadow-md"
                >
                  <Play className="w-4 h-4 text-white fill-white" />
                </motion.div>
                Jump Back In
              </h3>
              <div className="space-y-4">
                {currentlyWorkingOn.map((item, index) => (
                  <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSubjectClick(item.id)}
                    className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[28px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] cursor-pointer group relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                    <div className="flex items-center gap-4 mb-4 relative z-10">
                      <div className={`text-3xl bg-gradient-to-br ${item.color} p-4 rounded-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-slate-800 font-extrabold text-lg">{item.skill}</h4>
                        <p className="text-sm font-medium text-slate-500 mt-0.5">{item.module}</p>
                      </div>
                      <motion.div 
                        whileHover={{ scale: 1.1, backgroundColor: "#4CA1D9", color: "#fff" }}
                        className="bg-white p-2.5 rounded-full shadow-sm text-slate-400 border border-slate-100 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </motion.div>
                    </div>
                    <div className="bg-slate-100 rounded-full h-3 overflow-hidden shadow-inner relative z-10">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.progress}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${item.color} rounded-full relative`}
                      >
                        <motion.div 
                          animate={{ x: ["0%", "100%"] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="absolute top-0 bottom-0 left-0 w-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        />
                      </motion.div>
                    </div>
                    <p className="text-[11px] font-bold text-slate-400 mt-2.5 tracking-wider uppercase flex justify-between">
                      <span>Progress</span>
                      <span className={`bg-clip-text text-transparent bg-gradient-to-r ${item.color}`}>{item.progress}%</span>
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Subject Hub */}
          <motion.div variants={itemVariants}>
            <h3 className="text-slate-800 font-extrabold tracking-tight mb-4 flex items-center gap-2 text-lg">
              <motion.div 
                whileHover={{ rotate: 15 }}
                className="bg-gradient-to-br from-[#88BCA1] to-[#6D9B81] p-1.5 rounded-xl shadow-md"
              >
                <BookOpen className="w-4 h-4 text-white" />
              </motion.div>
              Explore Subjects
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {subjects.map((subject, index) => (
                <motion.div
                  key={subject.id}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  onHoverStart={() => setHoveredSubject(subject.id)}
                  onHoverEnd={() => setHoveredSubject(null)}
                  onClick={() => handleSubjectClick(subject.id)}
                  className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[28px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] cursor-pointer group relative overflow-hidden"
                >
                  <motion.div 
                    animate={hoveredSubject === subject.id ? { scale: 1.5, opacity: 0.1 } : { scale: 1, opacity: 0 }}
                    className={`absolute inset-0 bg-gradient-to-br ${subject.color} transition-all duration-300 rounded-full blur-2xl`}
                  />
                  
                  <motion.div 
                    animate={hoveredSubject === subject.id ? { y: -5 } : { y: 0 }}
                    className={`text-4xl bg-gradient-to-br ${subject.color} p-4 rounded-[20px] mb-4 text-center shadow-lg relative z-10`}
                  >
                    {subject.icon}
                  </motion.div>
                  <h4 className="text-slate-800 font-extrabold text-[15px] text-center relative z-10">{subject.name}</h4>
                  <p className="text-xs font-bold text-slate-400 text-center mt-1 relative z-10">{subject.courses.length} Quests</p>
                  
                  <div className="mt-5 relative z-10">
                    <div className="h-2 bg-slate-100/50 rounded-full overflow-hidden shadow-inner backdrop-blur-sm">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${subject.totalProgress}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className={`h-full bg-gradient-to-r ${subject.color} rounded-full`}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* View DreamToSkill Button (Interactive Overhaul) */}
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onNavigateToDreamToSkill}
            className="w-full bg-gradient-to-r from-[#3A86FF] via-[#4CA1D9] to-[#88BCA1] text-white rounded-[28px] p-1 shadow-[0_15px_40px_rgba(58,134,255,0.3)] relative overflow-hidden group"
          >
            <motion.div 
              animate={{ x: ["0%", "200%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
            />
            <div className="bg-white/20 backdrop-blur-md rounded-[24px] p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-extrabold text-lg">Dream to Skill Path</p>
                  <p className="text-xs font-medium opacity-90 mt-0.5">Visualize your entire journey</p>
                </div>
              </div>
              <div className="bg-white text-[#3A86FF] p-3 rounded-xl shadow-lg group-hover:translate-x-2 transition-transform">
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          </motion.button>

          <section className="rounded-3xl bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold">Learning activity</h2>
            <p className="mt-1 text-sm text-slate-600">10 XP per completed lesson. Every 200 XP earns a level. Finish a subject to earn a trophy.</p>
            <div className="my-4 flex justify-between">{Array.from({length:7},(_,i)=>{
              const d=new Date();d.setDate(d.getDate()+i-6);
              const total=completed.filter(l=>l.completedAt&&localDate(new Date(l.completedAt))===localDate(d)).length;
              return <div key={i} className="text-center text-xs"><strong className="mb-2 block rounded-xl bg-emerald-50 p-2 text-teal-800">{total}</strong>{d.toLocaleDateString("en",{weekday:"short"})}</div>
            })}</div>
            <p className="text-sm">Lessons completed each day · Last 7 days</p>
            {trophies.map(s=><p className="mt-3 font-bold" key={s.id}>🏆 {s.name}</p>)}
          </section>
          <motion.div variants={itemVariants}>
             <DailyReflectionPrompt onClick={() => setShowReflection(true)} />
          </motion.div>

        </motion.div>

        <AnimatePresence>
          {showReflection && (
            <ReflectionFeedback 
              onClose={() => setShowReflection(false)}
              onSubmit={handleReflectionSubmit}
            />
          )}
        </AnimatePresence>

        <BottomNavbar activeTab="learning" onTabChange={onTabChange} />
      </div>
    </div>
  );
}
