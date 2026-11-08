import {linkedRecords} from "../components/SchoolRecords";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, TrendingUp, BookOpen, Award, CheckCircle } from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from "recharts";
import { Progress } from "../components/ui/progress";
import { useERP } from "../contexts/ERPContext";

interface AcademicsPageProps {
  onBack: () => void;
}

export function AcademicsPage(props: AcademicsPageProps) {
  return linkedRecords("Marks|Subject details",props.onBack) ?? <SampleAcademicsPage {...props}/>;
}

function SampleAcademicsPage({ onBack }: AcademicsPageProps) {
  const { academics } = useERP();
  const [activeTab, setActiveTab] = useState<'overview' | 'subjects'>('overview');
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  // Get unique subjects
  const subjects = ['Mathematics', 'Science', 'English', 'Social Science', 'Hindi'];
  
  // Build performance data from context
  const overallPerformanceData = subjects.map(subject => {
    const subjectRecords = academics.filter(ac => ac.subject === subject);
    const ut1 = subjectRecords.find(r => r.assessmentType === 'unit-test-1');
    const ut2 = subjectRecords.find(r => r.assessmentType === 'unit-test-2');
    const term1 = subjectRecords.find(r => r.assessmentType === 'term-1');
    
    return {
      name: subject === 'Social Science' ? 'Social' : subject.split(' ')[0],
      Unit1: ut1 ? Math.round((ut1.score / ut1.maxScore) * 100) : 0,
      Unit2: ut2 ? Math.round((ut2.score / ut2.maxScore) * 100) : 0,
      Term1: term1 ? Math.round((term1.score / term1.maxScore) * 100) : 0,
      max: 100,
    };
  });
  
  // Calculate average score
  const allScores = overallPerformanceData.flatMap(s => [s.Unit1, s.Unit2, s.Term1]).filter(s => s > 0);
  const avgScore = allScores.length > 0 ? (allScores.reduce((a, b) => a + b, 0) / allScores.length).toFixed(1) : '0.0';

  // Build subject details
  const subjectsDetail: Record<string, any[]> = {};
  subjects.forEach(subject => {
    const records = academics.filter(ac => ac.subject === subject);
    subjectsDetail[subject.split(' ')[0]] = records.map(rec => ({
      assessment: rec.assessmentType === 'unit-test-1' ? 'Unit Test 1' : 
                 rec.assessmentType === 'unit-test-2' ? 'Unit Test 2' :
                 rec.assessmentType === 'term-1' ? 'Term 1 Exam' :
                 rec.assessmentType === 'term-2' ? 'Term 2 Exam' : 'Final Exam',
      score: rec.score,
      max: rec.maxScore,
      date: new Date(rec.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      remarks: rec.remarks || 'Good performance',
    }));
  });

  const subjectNames = subjects.map(s => s.split(' ')[0]);

  return (
    <div className="min-h-screen bg-calm-gradient pb-24">
      <div className="max-w-lg mx-auto bg-white min-h-screen shadow-sm">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#3A86FF] to-[#A7C7A9] p-6 pb-12 text-white sticky top-0 z-10 rounded-b-[40px] shadow-md">
          <div className="flex items-center gap-4 mb-6">
            <button onClick={onBack} className="p-2 bg-white/20 rounded-full backdrop-blur-sm transition-transform hover:scale-105">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Academic Performance</h1>
              <p className="text-sm opacity-90">Detailed progress & insights</p>
            </div>
          </div>
          
          {/* Custom Tabs in Header */}
          <div className="flex bg-white/20 p-1 rounded-2xl backdrop-blur-md">
            <button 
              onClick={() => { setActiveTab('overview'); setSelectedSubject(null); }}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all ${
                activeTab === 'overview' ? 'bg-white text-calm-blue shadow-sm' : 'text-white hover:bg-white/10'
              }`}
            >
              Overview
            </button>
            <button 
              onClick={() => setActiveTab('subjects')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all ${
                activeTab === 'subjects' ? 'bg-white text-calm-blue shadow-sm' : 'text-white hover:bg-white/10'
              }`}
            >
              Subject Details
            </button>
          </div>
        </div>

        <div className="p-6 -mt-6">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Overall Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 bg-soft-blue text-calm-blue rounded-full flex items-center justify-center mb-3">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div className="text-2xl font-bold text-deep-navy">{avgScore}%</div>
                    <div className="text-xs text-gray-500 font-medium">AVERAGE SCORE</div>
                  </div>
                  <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 bg-[#E8F5E9] text-[#2E7D32] rounded-full flex items-center justify-center mb-3">
                      <Award className="w-6 h-6" />
                    </div>
                    <div className="text-2xl font-bold text-deep-navy">Top 10%</div>
                    <div className="text-xs text-gray-500 font-medium">CLASS RANKING</div>
                  </div>
                </div>

                {/* Main Bar Chart */}
                <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-deep-navy mb-6">Term vs Unit Performance</h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={overallPerformanceData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} accessibilityLayer>
                        <CartesianGrid key="grid" strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis key="xaxis" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                        <YAxis key="yaxis" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                        <Tooltip 
                          key="tooltip"
                          cursor={{ fill: 'transparent' }}
                          contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Legend key="legend" iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                        <Bar key="bar1" dataKey="Unit1" name="Unit 1" fill="#B8E1FF" radius={[4, 4, 0, 0]} barSize={12} />
                        <Bar key="bar2" dataKey="Unit2" name="Unit 2" fill="#FFD166" radius={[4, 4, 0, 0]} barSize={12} />
                        <Bar key="bar3" dataKey="Term1" name="Term 1" fill="#3A86FF" radius={[4, 4, 0, 0]} barSize={12} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Progress Highlights */}
                <div className="bg-gradient-to-br from-[#FFFDF7] to-[#FFF8E1] rounded-3xl p-5 border border-[#FFF3D4]">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5 text-warm-gold" /> Highlights
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-sage-green shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">English scores improved by 8% from Unit 1 to Term 1.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-sage-green shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">Consistently maintained above 85% in Mathematics.</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            )}

            {activeTab === 'subjects' && !selectedSubject && (
              <motion.div
                key="subject-list"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                <p className="text-sm text-gray-500 mb-2 px-2">Select a subject to view detailed progress.</p>
                {subjectNames.map((subject, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setSelectedSubject(subject)}
                    className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-soft-blue flex items-center justify-center text-calm-blue group-hover:scale-110 transition-transform">
                          <BookOpen className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-gray-800 text-lg">{subject}</h3>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-calm-blue">
                          {overallPerformanceData.find(d => d.name === subject)?.Term1}%
                        </div>
                        <div className="text-[10px] text-gray-400 uppercase">Term 1</div>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                        <span>Latest Performance</span>
                        <span>Excellent</span>
                      </div>
                      <Progress value={overallPerformanceData.find(d => d.name === subject)?.Term1 || 0} className="h-2 bg-gray-100" />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'subjects' && selectedSubject && (
              <motion.div
                key="subject-detail"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-2">
                  <button onClick={() => setSelectedSubject(null)} className="p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors">
                    <ArrowLeft className="w-4 h-4 text-gray-600" />
                  </button>
                  <h2 className="text-xl font-bold text-deep-navy">{selectedSubject} Detail</h2>
                </div>

                {/* Line Chart for subject trend */}
                <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-700 mb-6 text-sm">Performance Trend</h3>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={subjectsDetail[selectedSubject as keyof typeof subjectsDetail]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} accessibilityLayer>
                        <defs key="defs">
                          <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3A86FF" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3A86FF" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid key="grid" strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis key="xaxis" dataKey="assessment" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} dy={10} />
                        <YAxis key="yaxis" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6b7280' }} />
                        <Tooltip 
                          key="tooltip"
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Area key="area" type="monotone" dataKey="score" stroke="#3A86FF" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Assessment List */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 pl-1">Assessment Records</h3>
                  {(subjectsDetail[selectedSubject as keyof typeof subjectsDetail] || []).map((record, idx) => (
                    <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-calm-blue" />
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-bold text-gray-800">{record.assessment}</h4>
                          <span className="text-xs text-gray-400">{record.date}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-bold text-calm-blue">{record.score}</span>
                          <span className="text-xs text-gray-500">/{record.max}</span>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-3 mt-3">
                        <p className="text-sm text-gray-600 italic">"{record.remarks}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}