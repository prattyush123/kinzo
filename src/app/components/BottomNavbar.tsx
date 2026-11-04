import { Home, GraduationCap, Heart, AlertCircle, User, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavbar({ activeTab, onTabChange }: BottomNavbarProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'learning', icon: GraduationCap, label: 'Learning' },
    { id: 'erp', icon: BookOpen, label: 'ERP' },
    { id: 'emergency', icon: AlertCircle, label: 'Emergency' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 px-4 z-40">
      <div className="max-w-lg mx-auto bg-white/90 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[32px] px-2 py-2 flex justify-around items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center gap-1 py-2 px-3 w-16"
            >
              <motion.div
                animate={{
                  y: isActive ? -4 : 0,
                  scale: isActive ? 1.1 : 1,
                }}
                className="relative z-10"
              >
                <Icon
                  className={`w-6 h-6 transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-600'
                  }`}
                />
              </motion.div>
              {isActive && (
                <motion.div
                  layoutId="activeTabBg"
                  className="absolute inset-0 bg-gradient-to-br from-[#4CA1D9] to-[#88BCA1] rounded-[24px] z-0 shadow-md"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              <motion.span 
                animate={{ opacity: isActive ? 1 : 0.7, y: isActive ? 2 : 0 }}
                className={`text-[10px] font-medium tracking-wide z-10 ${
                  isActive ? 'text-white' : 'text-slate-400'
                }`}
              >
                {tab.label}
              </motion.span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
