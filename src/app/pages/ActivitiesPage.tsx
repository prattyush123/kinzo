import {linkedRecords} from "../components/SchoolRecords";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Trophy, Medal, Star, Calendar } from "lucide-react";
import { useERP } from "../contexts/ERPContext";

interface ActivitiesPageProps {
  onBack: () => void;
}

export function ActivitiesPage(props: ActivitiesPageProps) {
  return linkedRecords("Activity|Notice",props.onBack) ?? <SampleActivitiesPage {...props}/>;
}

function SampleActivitiesPage({ onBack }: ActivitiesPageProps) {
  const { activities } = useERP();
  const [activeTab, setActiveTab] = useState<'school' | 'inter-school'>('school');

  // Filter activities by category (using a simple heuristic)
  const schoolActivities = activities
    .filter(a => a.category === 'sports' || a.category === 'cultural' || !a.activity.toLowerCase().includes('inter'))
    .map((a, idx) => ({
      id: a.id,
      name: a.activity,
      date: new Date(a.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
      role: 'Participant',
      achievement: a.award,
      icon: a.icon,
      color: idx % 3 === 0 ? 'from-blue-400 to-cyan-300' : idx % 3 === 1 ? 'from-orange-400 to-red-400' : 'from-purple-400 to-pink-400',
    }));

  const interSchoolActivities = activities
    .filter(a => a.activity.toLowerCase().includes('inter') || a.category === 'academic')
    .map((a, idx) => ({
      id: a.id,
      name: a.activity,
      host: 'Regional Competition',
      date: new Date(a.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
      achievement: a.award,
      icon: a.icon,
      color: idx % 3 === 0 ? 'from-yellow-400 to-amber-500' : idx % 3 === 1 ? 'from-gray-600 to-gray-800' : 'from-green-400 to-emerald-500',
    }));

  return (
    <div className="min-h-screen bg-calm-gradient pb-24">
      <div className="max-w-lg mx-auto bg-white min-h-screen shadow-sm">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#FFD166] to-[#F4A261] p-6 pb-12 text-white sticky top-0 z-10 rounded-b-[40px] shadow-md">
          <div className="flex items-center gap-4 mb-6">
            <button onClick={onBack} className="p-2 bg-white/20 rounded-full backdrop-blur-sm transition-transform hover:scale-105">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Co-Scholastic Activities</h1>
              <p className="text-sm opacity-90 text-amber-900">Achievements & Participations</p>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="flex bg-white/30 p-1 rounded-2xl backdrop-blur-md">
            <button 
              onClick={() => setActiveTab('school')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all ${
                activeTab === 'school' ? 'bg-white text-amber-600 shadow-sm' : 'text-amber-900 hover:bg-white/20'
              }`}
            >
              School Events
            </button>
            <button 
              onClick={() => setActiveTab('inter-school')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-xl transition-all ${
                activeTab === 'inter-school' ? 'bg-white text-amber-600 shadow-sm' : 'text-amber-900 hover:bg-white/20'
              }`}
            >
              Inter-School
            </button>
          </div>
        </div>

        <div className="p-6 -mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {activeTab === 'school' ? (
                schoolActivities.map((activity, index) => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    key={activity.id} 
                    className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow"
                  >
                    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${activity.color} opacity-10 rounded-bl-full`} />
                    
                    <div className="flex gap-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activity.color} flex items-center justify-center text-2xl shadow-inner shrink-0`}>
                        {activity.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-lg leading-tight mb-1">{activity.name}</h3>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {activity.date}</span>
                          <span className="w-1 h-1 rounded-full bg-gray-300" />
                          <span>{activity.role}</span>
                        </div>
                        
                        <div className="bg-[#FFFDF7] border border-[#FFF3D4] rounded-xl p-3 flex items-start gap-2">
                          <Trophy className="w-4 h-4 text-warm-gold shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-amber-800">{activity.achievement}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                interSchoolActivities.map((activity, index) => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    key={activity.id} 
                    className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 relative overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${activity.color} opacity-10 rounded-bl-full`} />
                    
                    <div className="flex gap-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activity.color} flex items-center justify-center text-2xl shadow-inner shrink-0`}>
                        {activity.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-lg leading-tight mb-1">{activity.name}</h3>
                        <p className="text-xs text-calm-blue font-medium mb-2 flex items-center gap-1">
                          <Star className="w-3 h-3" /> Hosted by {activity.host}
                        </p>
                        
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {activity.date}</span>
                        </div>
                        
                        <div className="bg-gray-50 rounded-xl p-3 flex items-start gap-2">
                          <Medal className="w-4 h-4 text-gray-600 shrink-0 mt-0.5" />
                          <span className="text-sm font-medium text-gray-800">{activity.achievement}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}