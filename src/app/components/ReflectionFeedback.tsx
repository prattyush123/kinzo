import { Heart, Smile, Meh, Frown, MessageSquare, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface ReflectionFeedbackProps {
  onClose: () => void;
  onSubmit: (mood: string, note: string) => Promise<boolean>;
}

export function ReflectionFeedback({ onClose, onSubmit }: ReflectionFeedbackProps) {
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const moods = [
    { id: 'amazing', emoji: '😄', label: 'Amazing', color: 'from-[#A8E6CF] to-[#C1EDDB]' },
    { id: 'good', emoji: '😊', label: 'Good', color: 'from-[#FFD97D] to-[#FFE29E]' },
    { id: 'okay', emoji: '😐', label: 'Okay', color: 'from-[#5EB8F5] to-[#7EC8F7]' },
    { id: 'tough', emoji: '😔', label: 'Tough', color: 'from-[#FF6B6B] to-[#FF8E8E]' },
  ];

  const handleSubmit = async () => {
    if (!selectedMood) return;
    
    if(!await onSubmit(selectedMood, note))return;
    setSubmitted(true);
    
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[24px] p-6 max-w-md w-full shadow-2xl"
      >
        {!submitted ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB] p-3 rounded-full">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-800">Learning Reflection</h3>
                  <p className="text-xs text-gray-500 mt-1">How did learning feel today? Your linked parent can read this reflection.</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Mood Selection */}
            <div className="mb-6">
              <p className="text-sm text-gray-700 mb-3">Select your mood:</p>
              <div className="grid grid-cols-4 gap-3">
                {moods.map((mood) => (
                  <motion.button
                    key={mood.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedMood(mood.id)}
                    className={`relative p-4 rounded-[16px] transition-all ${
                      selectedMood === mood.id
                        ? `bg-gradient-to-br ${mood.color} shadow-lg`
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="text-3xl mb-1">{mood.emoji}</div>
                    <p className={`text-xs ${
                      selectedMood === mood.id ? 'text-white' : 'text-gray-600'
                    }`}>
                      {mood.label}
                    </p>
                    
                    {selectedMood === mood.id && (
                      <motion.div
                        layoutId="selectedMood"
                        className="absolute inset-0 border-2 border-white rounded-[16px]"
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Optional Note */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4 text-gray-500" />
                <p className="text-sm text-gray-700">Add a note (optional):</p>
              </div>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What made today's learning special or challenging?"
                className="w-full bg-gray-50 border border-gray-200 rounded-[16px] p-3 text-sm focus:outline-none focus:border-[#A8E6CF] resize-none"
                rows={3}
              />
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!selectedMood}
              className={`w-full py-3 rounded-[16px] transition-all ${
                selectedMood
                  ? 'bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white hover:shadow-lg'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              Submit Reflection
            </button>
          </>
        ) : (
          // Success State
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center py-8"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: 2, duration: 0.5 }}
              className="text-7xl mb-4"
            >
              ✨
            </motion.div>
            <h3 className="text-gray-800 mb-2">Thank you!</h3>
            <p className="text-sm text-gray-600">Your reflection helps us support you better</p>
            <div className="mt-4 bg-gradient-to-r from-[#A8E6CF]/20 to-[#C1EDDB]/20 rounded-xl p-3">
              <p className="text-xs text-[#A8E6CF]">+ 10 XP Bonus for reflecting! 🎉</p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
