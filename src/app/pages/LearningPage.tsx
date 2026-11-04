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

  const achievements = [
    { name: 'Math Champion', description: 'Completed 50 math challenges', date: '2 days ago', icon: '🏆', unlocked: true },
    { name: 'Speed Reader', description: 'Read 10 books this month', date: '1 week ago', icon: '📚', unlocked: true },
    { name: 'Quiz Master', description: 'Perfect score on 5 quizzes', date: '3 days ago', icon: '⭐', unlocked: true },
    { name: 'Consistency Star', description: '7-day learning streak', date: 'Today', icon: '🔥', unlocked: true },
  ];

  const recommendedGoals = [
    { title: 'Master Multiplication Tables', difficulty: 'Medium', points: 50, duration: '2 weeks', icon: '📐', color: 'from-[#4CA1D9] to-[#3A86FF]' },
    { title: 'Learn 50 Python Concepts', difficulty: 'Easy', points: 30, duration: '1 week', icon: '💻', color: 'from-[#88BCA1] to-[#6D9B81]' },
    { title: 'Complete Science Project', difficulty: 'Hard', points: 100, duration: '3 weeks', icon: '🧪', color: 'from-[#FF6B6B] to-[#EF233C]' },
  ];

  const handleSubjectClick = (subjectId: string) => {
    if (onNavigateToSubject) {
      onNavigateToSubject(subjectId);
    }
  };

  const handleReflectionSubmit = (feedback: string) => {
    console.log("Reflection submitted:", feedback);
    setShowReflection(false);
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
              { label: 'Trophies', value: 12, color: 'text-[#88BCA1]' },
              { label: 'Total XP', value: 540, color: 'text-[#FFD166]' }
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
          {/* Learning Streak Component container style enhancement */}
          <motion.div variants={itemVariants} className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFD166]/20 to-[#FF6B6B]/20 rounded-[32px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <LearningStreakCard 
              streakDays={12}
              totalXP={540}
              currentLevel={3}
              xpToNextLevel={200}
              currentXP={140}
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

          {/* Radar & Weekly Stats */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[32px] p-2 shadow-sm">
              <SkillRadarChart />
            </div>
            <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[32px] p-2 shadow-sm">
              <WeeklyLearningGraph />
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div variants={itemVariants}>
            <h3 className="text-slate-800 font-extrabold tracking-tight mb-4 flex items-center gap-2 text-lg">
              <motion.div 
                whileHover={{ rotate: 20, scale: 1.1 }}
                className="bg-gradient-to-br from-[#FFD166] to-[#FF9F1C] p-1.5 rounded-xl shadow-md"
              >
                <Award className="w-4 h-4 text-white" />
              </motion.div>
              Trophy Room
            </h3>
            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[24px] p-4 shadow-sm flex items-center gap-4 cursor-pointer group"
                >
                  <motion.div 
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl bg-gradient-to-br from-slate-50 to-slate-100 p-3 rounded-[20px] shadow-inner group-hover:shadow-md transition-shadow"
                  >
                    {achievement.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="text-slate-800 font-bold">{achievement.name}</h4>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">{achievement.description}</p>
                    <p className="text-[10px] font-bold text-[#A8E6CF] mt-1.5 uppercase tracking-wider">{achievement.date}</p>
                  </div>
                  {achievement.unlocked && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="bg-gradient-to-br from-[#88BCA1] to-[#6D9B81] w-8 h-8 rounded-full flex items-center justify-center shadow-md"
                    >
                      <span className="text-white text-sm font-bold">✓</span>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recommended Goals */}
          <motion.div variants={itemVariants}>
            <h3 className="text-slate-800 font-extrabold tracking-tight mb-4 flex items-center gap-2 text-lg">
              <motion.div 
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-gradient-to-br from-[#FF6B6B] to-[#EF233C] p-1.5 rounded-xl shadow-md"
              >
                <Target className="w-4 h-4 text-white" />
              </motion.div>
              Next Quests
            </h3>
            <div className="space-y-3">
              {recommendedGoals.map((goal, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[24px] p-5 shadow-sm group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`text-3xl bg-gradient-to-br ${goal.color} p-4 rounded-[20px] shadow-lg text-white`}>
                      {goal.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-slate-800 font-bold">{goal.title}</h4>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wider ${
                          goal.difficulty === 'Easy' ? 'bg-[#88BCA1]/20 text-[#6D9B81]' :
                          goal.difficulty === 'Medium' ? 'bg-[#FFD166]/20 text-[#FF9F1C]' :
                          'bg-[#FF6B6B]/20 text-[#EF233C]'
                        }`}>
                          {goal.difficulty}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">⏱️ {goal.duration}</span>
                      </div>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`bg-gradient-to-br ${goal.color} text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg opacity-90 hover:opacity-100 transition-opacity`}
                    >
                      Play
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Leaderboard />
          </motion.div>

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