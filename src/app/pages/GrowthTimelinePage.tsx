import { ArrowLeft, Trophy, Star, BookOpen, Target, TrendingUp, CalendarDays } from 'lucide-react';
import { motion } from 'motion/react';

interface GrowthTimelinePageProps {
  onBack: () => void;
}

export function GrowthTimelinePage({ onBack }: GrowthTimelinePageProps) {
  const timelineData = [
    {
      id: 1,
      date: 'March 2026',
      type: 'achievement',
      icon: Trophy,
      color: 'bg-amber-500',
      title: 'Top 10% in State Science Olympiad',
      desc: 'Achieved 95th percentile ranking across all participating schools.',
      metrics: null
    },
    {
      id: 2,
      date: 'February 2026',
      type: 'academic',
      icon: TrendingUp,
      color: 'bg-indigo-500',
      title: 'Mid-Term Examinations',
      desc: 'Consistent improvement shown across all STEM subjects.',
      metrics: { math: '92%', science: '88%', english: '85%' }
    },
    {
      id: 3,
      date: 'January 2026',
      type: 'behavior',
      icon: Star,
      color: 'bg-emerald-500',
      title: 'Student of the Month',
      desc: 'Awarded for exceptional leadership during group projects and perfect attendance.',
      metrics: null
    },
    {
      id: 4,
      date: 'December 2025',
      type: 'goal',
      icon: Target,
      color: 'bg-blue-500',
      title: 'Mastered Algebra Fundamentals',
      desc: 'Completed all AI Study Planner modules for basic algebra 2 weeks ahead of schedule.',
      metrics: null
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-slate-800">Growth Timeline</h1>
              <p className="text-xs font-medium text-slate-500">Academic & Personal Journey</p>
            </div>
          </div>
          <button className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2">
            <CalendarDays className="w-4 h-4" /> 2025-2026
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 relative">
        {/* Continuous Line */}
        <div className="absolute left-8 sm:left-1/2 top-8 bottom-8 w-0.5 bg-slate-200 -translate-x-1/2"></div>

        <div className="space-y-12">
          {timelineData.map((item, index) => {
            const Icon = item.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative flex items-center sm:justify-between ${isEven ? 'sm:flex-row-reverse' : ''}`}
              >
                {/* Marker */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-4 border-white shadow-sm flex items-center justify-center z-10 bg-white">
                  <div className={`w-full h-full rounded-full ${item.color} flex items-center justify-center`}>
                    <Icon className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>

                {/* Content Card */}
                <div className="ml-16 sm:ml-0 w-full sm:w-[calc(50%-2.5rem)]">
                  <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
                    {/* Arrow pointing to line (desktop only) */}
                    <div className={`hidden sm:block absolute top-4 w-3 h-3 bg-white border-t border-r border-slate-200 transform ${isEven ? '-left-1.5 -rotate-135 border-t-0 border-r-0 border-b border-l' : '-right-1.5 rotate-45'}`}></div>
                    
                    <span className="text-xs font-bold text-slate-400 mb-2 block uppercase tracking-wider">{item.date}</span>
                    <h3 className="font-bold text-slate-800 text-lg mb-2 leading-tight">{item.title}</h3>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">{item.desc}</p>
                    
                    {item.metrics && (
                      <div className="mt-4 flex gap-3 flex-wrap">
                        {Object.entries(item.metrics).map(([key, val]) => (
                          <div key={key} className="bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-500 capitalize">{key}</span>
                            <span className="text-sm font-black text-indigo-600">{val}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  );
}