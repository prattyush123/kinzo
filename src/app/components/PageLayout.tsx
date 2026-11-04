import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { BottomNavbar } from './BottomNavbar';

interface PageLayoutProps {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function PageLayout({ title, onBack, children, activeTab, onTabChange }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-calm-gradient pb-24 font-sans text-slate-800">
      <div className="max-w-lg mx-auto">
        {/* Top Navigation */}
        <div className="sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 px-6 py-4 shadow-sm">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="p-2.5 bg-white shadow-sm hover:bg-slate-50 rounded-full transition-colors border border-slate-100 text-slate-600"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-[#2B5B84] to-[#4CA1D9] bg-clip-text text-transparent">{title}</h2>
          </div>
        </div>

        {/* Page Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="p-6"
        >
          {children}
        </motion.div>

        {/* Bottom Navigation - only render if props provided */}
        {activeTab && onTabChange && (
          <BottomNavbar activeTab={activeTab} onTabChange={onTabChange} />
        )}
      </div>
    </div>
  );
}