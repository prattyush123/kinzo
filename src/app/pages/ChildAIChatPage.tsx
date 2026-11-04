import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Send, Mic, Sparkles, BookOpen, BrainCircuit, Target, HelpCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChildAIChatPageProps {
  onBack: () => void;
  userName?: string | null;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  type?: 'text' | 'concept' | 'quiz' | 'suggestion';
}

export function ChildAIChatPage({ onBack, userName }: ChildAIChatPageProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'ai', text: `Hi ${userName ? userName.split(' ')[0] : 'there'}! I'm Ava, your personal tutor. I can help with homework, explain tricky concepts, or give you a quick quiz to test your skills. What should we explore today? 🚀` }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { icon: BookOpen, label: 'Help with Homework', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: BrainCircuit, label: 'Explain a Concept', color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: HelpCircle, label: 'Generate a Quiz', color: 'text-amber-500', bg: 'bg-amber-50' },
    { icon: Target, label: 'Show my weak areas', color: 'text-rose-500', bg: 'bg-rose-50' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    const newMsg: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages(prev => [...prev, newMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let aiText = "That's a great question! Let's break it down step-by-step so it's super easy to understand.";
      let type: Message['type'] = 'text';

      const lowerText = text.toLowerCase();
      if (lowerText.includes('homework') || lowerText.includes('help')) {
        aiText = "I'd love to help with your homework! What subject are we working on? You can just type the question, and we'll solve it together.";
        type = 'text';
      } else if (lowerText.includes('concept') || lowerText.includes('explain')) {
        aiText = "Imagine gravity like an invisible magnet inside the Earth. It pulls everything towards the center! That's why when you jump, you always come back down. 🌍🧲 Make sense?";
        type = 'concept';
      } else if (lowerText.includes('quiz')) {
        aiText = "Awesome, let's do a quick Math quiz! 🧮\n\nQuestion 1: If you have 3 apples and you multiply them by 4, how many apples do you have?\nA) 7\nB) 12\nC) 9\n\nType your answer!";
        type = 'quiz';
      } else if (lowerText.includes('weak')) {
        aiText = "Looking at your recent practice, you're doing amazing in Science! 🌟 We could spend a little more time practicing Fractions in Math. Want to try a fun fraction puzzle now?";
        type = 'suggestion';
      }

      setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'ai', text: aiText, type }]);
    }, 1500);
  };

  const handleMicClick = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate listening for 3 seconds then sending
      setTimeout(() => {
        setIsRecording(false);
        handleSend("Explain photosynthesis to me");
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF] flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl sticky top-0 z-30 px-6 py-4 flex items-center justify-between shadow-sm border-b border-[#E0F2FE]">
        <div className="flex items-center">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-[#E0F2FE] rounded-full transition">
            <ChevronLeft className="w-6 h-6 text-[#0369A1]" />
          </button>
          <div className="ml-2 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#818CF8] flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#0F172A] leading-tight">Ava</h1>
              <p className="text-xs font-semibold text-[#0EA5E9]">Your Personal Tutor</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 pb-32">
        {messages.length === 1 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <p className="text-sm font-bold text-[#64748B] mb-3 ml-1 uppercase tracking-wider">Quick Actions</p>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <button 
                    key={idx}
                    onClick={() => handleSend(action.label)}
                    className="flex flex-col items-center text-center gap-2 p-4 bg-white rounded-2xl border border-[#E0F2FE] shadow-sm hover:shadow-md transition-all active:scale-95"
                  >
                    <div className={`w-10 h-10 rounded-full ${action.bg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${action.color}`} />
                    </div>
                    <span className="text-xs font-bold text-[#334155]">{action.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        <div className="space-y-6">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] rounded-3xl px-5 py-3.5 shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-gradient-to-r from-[#0EA5E9] to-[#3B82F6] text-white rounded-tr-sm'
                    : 'bg-white border border-[#E0F2FE] text-[#334155] rounded-tl-sm'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{msg.text}</p>
                </div>
              </motion.div>
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-white border border-[#E0F2FE] rounded-3xl rounded-tl-sm px-5 py-4 shadow-sm flex gap-1.5 items-center">
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-[#94A3B8] rounded-full" />
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-[#94A3B8] rounded-full" />
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-[#94A3B8] rounded-full" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-[#E0F2FE] p-4 pb-8 z-40">
        <div className="max-w-lg mx-auto relative">
          <AnimatePresence>
            {isRecording && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute -top-16 left-0 right-0 flex items-center justify-center gap-1"
              >
                <div className="bg-slate-800 text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-sm font-bold">Listening...</span>
                  <div className="flex gap-1 items-center ml-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ height: ['8px', '24px', '8px'] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.1, ease: 'easeInOut' }}
                        className="w-1 bg-white rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-end gap-3">
            <div className="flex-1 bg-[#F1F5F9] rounded-3xl border border-[#E2E8F0] flex items-center pr-2 focus-within:ring-2 focus-within:ring-[#BAE6FD] focus-within:bg-white transition-all shadow-inner">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend(inputValue);
                  }
                }}
                placeholder={isRecording ? "Listening..." : "Ask Ava anything..."}
                disabled={isRecording}
                className="flex-1 bg-transparent border-none focus:ring-0 resize-none py-3.5 px-5 max-h-32 text-sm font-medium text-[#0F172A] placeholder-[#94A3B8]"
                rows={1}
              />
              <button 
                onClick={handleMicClick}
                className={`p-2.5 rounded-full transition-all flex-shrink-0 ${isRecording ? 'bg-rose-500 text-white shadow-md animate-bounce' : 'text-[#64748B] hover:bg-[#E2E8F0] hover:text-[#0F172A]'}`}
              >
                <Mic className="w-5 h-5" />
              </button>
            </div>
            <button
              onClick={() => handleSend(inputValue)}
              disabled={(!inputValue.trim() && !isRecording) || isRecording}
              className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0EA5E9] to-[#3B82F6] text-white flex items-center justify-center shrink-0 disabled:opacity-50 disabled:scale-95 transition-all shadow-md active:scale-90"
            >
            <Send className="w-5 h-5 ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}