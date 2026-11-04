import { Home, Settings, GraduationCap, BarChart3, Bot } from 'lucide-react';
import { motion } from 'motion/react';

interface ParentBottomNavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function ParentBottomNavbar({ activeTab, onTabChange }: ParentBottomNavbarProps) {
  const tabs = [
    { id: 'parent-home', icon: Home, label: 'Home' },
    { id: 'parent-erp', icon: GraduationCap, label: 'ERP' },
    { id: 'parent-reports', icon: BarChart3, label: 'Reports' },
    { id: 'parent-chat', icon: Bot, label: 'Ava Chat' },
    { id: 'parent-settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-xl z-40">
      <div className="max-w-lg mx-auto px-2 py-3">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="relative flex flex-col items-center gap-1 px-4 py-2 transition-all"
              >
                <div className={`relative ${isActive ? 'text-[#5EB8F5]' : 'text-gray-400'}`}>
                  <Icon className="w-6 h-6" />
                  {isActive && (
                    <motion.div
                      layoutId="parent-active-tab"
                      className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#5EB8F5] rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </div>
                <span className={`text-xs ${isActive ? 'text-[#5EB8F5]' : 'text-gray-500'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
