import { QuickStatCard } from './QuickStatCard';

export function QuickStats() {
  const stats = [
    { icon: '❤️', label: 'Heart Rate', value: '72 bpm', gradient: 'bg-gradient-to-br from-[#FF6B6B] to-[#FF8E8E]' },
    { icon: '💧', label: 'Hydration', value: '80%', gradient: 'bg-gradient-to-br from-[#5EB8F5] to-[#7EC8F7]' },
    { icon: '🛌', label: 'Sleep', value: '7.5 hrs', gradient: 'bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB]' },
    { icon: '🏆', label: 'Focus', value: '245 pts', gradient: 'bg-gradient-to-br from-[#FFD97D] to-[#FFE29E]' },
    { icon: '🫁', label: 'SpO₂', value: '98%', gradient: 'bg-gradient-to-br from-[#B4A7D6] to-[#C9BFE3]' },
  ];

  return (
    <div className="mb-6">
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {stats.map((stat, index) => (
          <QuickStatCard key={index} {...stat} />
        ))}
      </div>
    </div>
  );
}
