import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Send, Mic, Sparkles, BookOpen, Lightbulb, History, Target, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ParentBottomNavbar } from '../components/ParentBottomNavbar';

interface ParentAIChatPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
  userName?: string | null;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  type?: 'text' | 'concept' | 'homework' | 'suggestion';
}

export function ParentAIChatPage({ onTabChange, onBack, userName }: ParentAIChatPageProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'ai', text: `Hi ${userName ? userName.split(' ')[0] : 'there'}! I'm Ava, your parenting & education assistant. I can help simplify concepts for your child, assist with homework, or suggest personalized learning paths. How can I help today?` }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { icon: BookOpen, label: 'Simplify Fraction Addition', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: Lightbulb, label: 'Suggest study techniques', color: 'text-amber-500', bg: 'bg-amber-50' },
    { icon: Target, label: 'Review Science strengths', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { icon: History, label: 'Recent doubts history', color: 'text-purple-500', bg: 'bg-purple-50' }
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

    // Simulate AI response based on context
    setTimeout(() => {
      setIsTyping(false);
      let aiText = "That's a great question! Based on David's recent performance, I'd suggest focusing on breaking down the problem into smaller visual chunks. Let's look at a step-by-step approach...";
      let type: Message['type'] = 'text';

      if (text.toLowerCase().includes('fraction') || text.toLowerCase().includes('simplify')) {
        aiText = "Here is a simple way to explain Fraction Addition: Imagine you have a pizza. If you have 1/4 of a pizza and your child has 1/4, together you have 2/4. The bottom number (denominator) stays the same because the size of the slices doesn't change!";
        type = 'concept';
      } else if (text.toLowerCase().includes('study') || text.toLowerCase().includes('technique')) {
        aiText = "Based on David's profile, he's a visual learner. I recommend the Pomodoro technique (25 mins focus, 5 mins break) combined with mind maps for science topics.";
        type = 'suggestion';
      } else if (text.toLowerCase().includes('history') || text.toLowerCase().includes('doubt')) {
        aiText = "Here are the top doubts David had this week:\n1. Photosynthesis process (Resolved)\n2. Long division (Needs review)\n3. Historical dates memorization (Active)";
        type = 'text';
      }

      setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'ai', text: aiText, type }]);
    }, 1500);
  };

  const handleMicClick = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        handleSend("How can I help my child with their Science homework tonight?");
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl sticky top-0 z-30 px-6 py-4 flex items-center justify-between shadow-sm border-b border-gray-100">
        <div className="flex items-center">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div className="ml-2 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-800 leading-tight">Ava AI</h1>
              <p className="text-xs font-semibold text-indigo-500">Smart Parenting Assistant</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-32 max-w-2xl mx-auto w-full">
        {/* Quick Actions if only welcome message exists */}
        {messages.length === 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 mt-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">Suggested Prompts</p>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSend(action.label)}
                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all text-sm font-medium text-gray-700"
                  >
                    <Icon className={`w-4 h-4 ${action.color}`} />
                    {action.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Messages */}
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] rounded-3xl p-4 shadow-sm ${
                msg.sender === 'user' 
                  ? 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-tr-sm' 
                  : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'
              }`}>
                {msg.sender === 'ai' && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-indigo-500" />
                    <span className="text-xs font-bold text-indigo-500">Ava</span>
                  </div>
                )}
                
                {/* Concept breakdown styling */}
                {msg.type === 'concept' ? (
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <div className="bg-indigo-50 p-3 rounded-2xl border border-indigo-100 text-sm">
                      <strong>Pro Tip:</strong> Try using Lego blocks or sliced apples to physically show this to David!
                    </div>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                )}

                {/* Smart recommendations follow up */}
                {msg.sender === 'ai' && msg.type !== 'text' && (
                  <div className="mt-3 flex gap-2 overflow-x-auto hide-scrollbar pt-2 border-t border-gray-100">
                    <button className="whitespace-nowrap px-3 py-1.5 bg-gray-50 rounded-full text-xs font-bold text-gray-600 border border-gray-200">Practice more questions</button>
                    <button className="whitespace-nowrap px-3 py-1.5 bg-gray-50 rounded-full text-xs font-bold text-gray-600 border border-gray-200">Explain simpler</button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-white border border-gray-100 rounded-3xl rounded-tl-sm p-4 shadow-sm flex gap-1.5 items-center h-12 w-16">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-200 p-4 z-40 pb-24">
        <div className="max-w-2xl mx-auto relative flex items-center gap-2">
          <button 
            onClick={handleMicClick}
            className={`p-3 rounded-full flex shrink-0 transition-all ${isRecording ? 'bg-red-500 text-white animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
          >
            <Mic className="w-5 h-5" />
          </button>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
              placeholder="Ask Ava anything..."
              className="w-full bg-white border border-gray-300 rounded-full py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
            />
            <button
              onClick={() => handleSend(inputValue)}
              disabled={!inputValue.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full text-indigo-600 disabled:text-gray-400 hover:bg-indigo-50 transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      <ParentBottomNavbar activeTab="parent-chat" onTabChange={onTabChange} />
    </div>
  );
}