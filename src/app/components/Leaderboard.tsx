import { Trophy, Medal, Users, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export function Leaderboard() {
  const [privacyMode, setPrivacyMode] = useState(true);

  const leaderboardData = [
    { rank: 1, name: 'Emma J.', xp: 540, streak: 12, avatar: '👧', isCurrentUser: true },
    { rank: 2, name: privacyMode ? 'User_***' : 'Alex K.', xp: 520, streak: 10, avatar: '👦' },
    { rank: 3, name: privacyMode ? 'User_***' : 'Sarah M.', xp: 495, streak: 8, avatar: '👧' },
    { rank: 4, name: privacyMode ? 'User_***' : 'Mike T.', xp: 470, streak: 9, avatar: '👦' },
    { rank: 5, name: privacyMode ? 'User_***' : 'Lisa W.', xp: 450, streak: 7, avatar: '👧' },
  ];

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-[#FFD97D] to-[#FFE29E]';
    if (rank === 2) return 'from-[#A8E6CF] to-[#C1EDDB]';
    if (rank === 3) return 'from-[#FF6B6B] to-[#FF8E8E]';
    return 'from-gray-50 to-gray-100';
  };

  return (
    <div className="bg-white rounded-[20px] p-5 shadow-lg mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-gray-800 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#FFD97D]" />
            Leaderboard
          </h3>
          <p className="text-xs text-gray-500 mt-1">Weekly rankings</p>
        </div>

        {/* Privacy Toggle */}
        <button
          onClick={() => setPrivacyMode(!privacyMode)}
          className={`flex items-center gap-2 px-3 py-1 rounded-lg text-xs transition-all ${
            privacyMode
              ? 'bg-[#5EB8F5]/10 text-[#5EB8F5]'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          <Lock className="w-3 h-3" />
          {privacyMode ? 'Private' : 'Public'}
        </button>
      </div>

      {/* Info Banner */}
      {privacyMode && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-[#5EB8F5]/10 rounded-xl p-3 mb-4"
        >
          <p className="text-xs text-gray-700">
            🔒 Privacy mode on: Other users' names are hidden
          </p>
        </motion.div>
      )}

      {/* Leaderboard List */}
      <div className="space-y-2">
        {leaderboardData.map((user, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`rounded-[16px] p-3 ${
              user.isCurrentUser
                ? 'bg-gradient-to-r from-[#5EB8F5]/20 to-[#A8E6CF]/20 border-2 border-[#5EB8F5]'
                : 'bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3">
              {/* Rank */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getRankColor(user.rank)} flex items-center justify-center shadow-md`}>
                <span className="text-xl">{getRankIcon(user.rank)}</span>
              </div>

              {/* Avatar & Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{user.avatar}</span>
                  <h4 className="text-gray-800">{user.name}</h4>
                  {user.isCurrentUser && (
                    <span className="bg-[#5EB8F5] text-white text-xs px-2 py-0.5 rounded-full">You</span>
                  )}
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-gray-500">⭐ {user.xp} XP</span>
                  <span className="text-xs text-[#FF6B6B]">🔥 {user.streak} days</span>
                </div>
              </div>

              {/* Medal for Top 3 */}
              {user.rank <= 3 && (
                <Medal className={`w-5 h-5 ${
                  user.rank === 1 ? 'text-[#FFD97D]' :
                  user.rank === 2 ? 'text-[#A8E6CF]' :
                  'text-[#FF6B6B]'
                }`} />
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Motivation Footer */}
      <div className="mt-4 bg-gradient-to-r from-[#FFD97D]/10 to-[#FFE29E]/10 rounded-xl p-3">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-[#FFD97D]" />
          <p className="text-xs text-gray-700">
            You're doing great! Keep learning to climb the leaderboard! 🚀
          </p>
        </div>
      </div>
    </div>
  );
}
