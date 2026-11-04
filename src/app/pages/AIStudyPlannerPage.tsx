import { useState } from 'react';
import { ArrowLeft, Calendar, Clock, CheckCircle2, Circle, AlertCircle, Sparkles, TrendingUp, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface AIStudyPlannerPageProps {
  onBack: () => void;
  onViewWeeklyPlan: () => void;
}

export function AIStudyPlannerPage({ onBack, onViewWeeklyPlan }: AIStudyPlannerPageProps) {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      subject: 'Physics',
      topic: 'Chapter 3: Forces & Motion',
      duration: '45 mins',
      priority: 'High',
      reason: 'Based on recent drop in unit test scores (-15%)',
      completed: false,
      time: '4:00 PM'
    },
    {
      id: 2,
      subject: 'Mathematics',
      topic: 'Algebra Practice Set',
      duration: '30 mins',
      priority: 'Medium',
      reason: 'Weekly maintenance required',
      completed: true,
      time: '5:00 PM'
    },
    {
      id: 3,
      subject: 'English',
      topic: 'Read Chapter 4 Literature',
      duration: '20 mins',
      priority: 'Low',
      reason: 'Assignment due tomorrow',
      completed: false,
      time: '6:30 PM'
    }
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-4">
            <button onClick={onBack} className="p-2 -ml-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-sm">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-300" /> AI Study Planner
              </h1>
              <p className="text-sm font-medium text-indigo-100">Dynamically generated for optimal growth</p>
            </div>
          </div>
          
          {/* Progress Overview */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex justify-between items-end mb-2">
              <div>
                <div className="text-3xl font-black">{Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100)}%</div>
                <div className="text-sm text-indigo-100 font-medium">Daily Goal Completed</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold flex items-center gap-1 justify-end">
                  <TrendingUp className="w-4 h-4 text-emerald-300" /> +5%
                </div>
                <div className="text-xs text-indigo-100">Expected Score Impact</div>
              </div>
            </div>
            <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(tasks.filter(t => t.completed).length / tasks.length) * 100}%` }}
                className="h-full bg-gradient-to-r from-emerald-400 to-emerald-300"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-slate-800 text-lg flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-500" /> Today's Schedule
          </h2>
          <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
            Auto-adjusted
          </span>
        </div>

        <div className="space-y-4">
          {tasks.map(task => (
            <motion.div 
              key={task.id}
              className={`bg-white border rounded-2xl p-4 shadow-sm transition-all ${task.completed ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200'}`}
            >
              <div className="flex gap-4">
                <button onClick={() => toggleTask(task.id)} className="mt-1 flex-shrink-0">
                  {task.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-300" />
                  )}
                </button>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`font-bold ${task.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                      {task.subject}
                    </h3>
                    <div className="flex items-center gap-1 text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                      <Clock className="w-3 h-3" /> {task.time}
                    </div>
                  </div>
                  <p className={`text-sm mb-3 ${task.completed ? 'text-slate-400' : 'text-slate-600 font-medium'}`}>
                    {task.topic}
                  </p>
                  
                  {!task.completed && (
                    <div className="bg-indigo-50 rounded-xl p-3 flex gap-3 mt-2">
                      <Sparkles className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-indigo-800 mb-0.5">AI Reason</div>
                        <div className="text-xs text-indigo-600 font-medium leading-relaxed">{task.reason}</div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex gap-2 mt-3">
                    <span className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded">
                      {task.duration}
                    </span>
                    {task.priority === 'High' && (
                      <span className="text-xs font-bold px-2 py-1 bg-rose-100 text-rose-700 rounded flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> High Priority
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <button 
          onClick={onViewWeeklyPlan}
          className="w-full mt-6 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <BookOpen className="w-5 h-5" /> View Weekly Plan
        </button>
      </div>
    </div>
  );
}