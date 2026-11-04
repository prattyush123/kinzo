import { Sparkles, Send, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface Message {
  type: 'ai' | 'user';
  text: string;
  timestamp: Date;
}

export function AIMentor() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      type: 'ai',
      text: "Hey Emma! 👋 I noticed you've improved in Spanish! Want to take a mini quiz today to earn double points?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const suggestions = [
    "📚 Review Math Module 3",
    "🎯 Take Spanish Quiz",
    "⭐ Complete Daily Goal",
    "📖 Read for 15 minutes",
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    setMessages(prev => [...prev, {
      type: 'user',
      text: inputValue,
      timestamp: new Date(),
    }]);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "That's a great idea! Let me help you with that. 🌟",
        "Awesome! I'll prepare some exercises for you. 📝",
        "Perfect timing! Here's what I suggest... 💡",
        "Great question! Let me find the best resources for you. 🔍",
      ];
      
      setMessages(prev => [...prev, {
        type: 'ai',
        text: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      }]);
    }, 1000);

    setInputValue('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setMessages(prev => [...prev, 
      {
        type: 'user',
        text: suggestion,
        timestamp: new Date(),
      },
      {
        type: 'ai',
        text: "Great choice! I'm preparing personalized content for you. This will earn you extra XP! 🎉",
        timestamp: new Date(),
      }
    ]);
  };

  return (
    <>
      {/* Floating AI Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-32 right-6 z-50 bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB] w-16 h-16 rounded-full shadow-2xl flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Sparkles className="w-7 h-7 text-white" />
          </motion.div>
          
          {/* Notification Badge */}
          <div className="absolute -top-1 -right-1 bg-[#FF6B6B] w-5 h-5 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">1</span>
          </div>
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 z-50 w-80 max-h-[500px] bg-white rounded-[20px] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#A8E6CF] to-[#C1EDDB] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/30 p-2 rounded-full">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="text-white">
                  <h4>AI Study Buddy</h4>
                  <p className="text-xs opacity-90">Always here to help!</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gradient-to-b from-gray-50 to-white">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-[16px] px-4 py-2 ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white'
                        : 'bg-white border border-gray-100 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Suggestions */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-2">Quick Actions:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="bg-white border border-gray-200 px-3 py-1 rounded-full text-xs text-gray-700 hover:bg-[#A8E6CF]/10 hover:border-[#A8E6CF] transition-all"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#A8E6CF]"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-gradient-to-r from-[#A8E6CF] to-[#C1EDDB] p-2 rounded-full hover:opacity-90 transition-opacity"
                >
                  <Send className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
