import {findAnswer} from "../data/aiKnowledgeBase";
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Send, Sparkles, BookOpen, BrainCircuit, Target, HelpCircle, Loader2 } from 'lucide-react';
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
    { id: '1', sender: 'ai', text: `Hi ${userName ? userName.split(' ')[0] : 'there'}! I'm Ava, your offline study helper. I can look up topics in my notes or give you a maths question. What should we explore today? 🚀` }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [quiz,setQuiz]=useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { icon: BookOpen, label: 'Explain trigonometry', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: BrainCircuit, label: 'Explain loops in Python', color: 'text-purple-500', bg: 'bg-purple-50' },
    { icon: HelpCircle, label: 'Generate a Quiz', color: 'text-amber-500', bg: 'bg-amber-50' },
    { icon: Target, label: 'What is photosynthesis?', color: 'text-rose-500', bg: 'bg-rose-50' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const newMsg: Message = { id: Date.now().toString(), sender: 'user', text };
    setMessages(prev => [...prev, newMsg]);
    setInputValue('');
    let answer=findAnswer(text);
    if (/^(generate a quiz|quiz|another quiz)$/i.test(text.trim())){
      const a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8);
      setQuiz(a*b);
      answer='What is '+a+' × '+b+'? Type the number to check your answer.';
    }else if(quiz && /^-?\d+(\.\d+)?$/.test(text.trim())){
      answer=Number(text)===quiz?'Correct! Type quiz for another question.':'Try again. Add the first number once for each group in the second number.';
      if(Number(text)===quiz)setQuiz(0);
    }
    setMessages(prev=>[...prev,{id:crypto.randomUUID(),sender:"ai",text:answer}]);
  };

  return (
    <div className="min-h-screen bg-[#F0F9FF] flex flex-col font-sans">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl sticky top-0 z-30 px-6 py-4 flex items-center justify-between shadow-sm border-b border-[#E0F2FE]">
        <div className="flex items-center">
          <button aria-label="Back from Ava" onClick={onBack} className="p-3 -ml-2 hover:bg-[#E0F2FE] rounded-full transition">
            <ChevronLeft className="w-6 h-6 text-[#0369A1]" />
          </button>
          <div className="ml-2 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#818CF8] flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#0F172A] leading-tight">Ava</h1>
              <p className="text-xs font-semibold text-[#0EA5E9]">Offline study notes</p>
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
                  <button key={action.label} onClick={()=>handleSend(action.label)}
                    className={"flex min-h-20 flex-col gap-2 rounded-3xl p-4 text-left font-semibold text-slate-800 "+action.bg}>
                    <Icon className={action.color} size={22}/>{action.label}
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

          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-[#E0F2FE] p-4 pb-8 z-40">
        <div className="max-w-lg mx-auto relative">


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
                aria-label="Study question" placeholder="Ask about a study topic"

                className="flex-1 min-w-0 bg-transparent border-none focus:ring-0 resize-none py-3.5 px-5 max-h-32 text-sm font-medium text-[#0F172A] placeholder-slate-600"
                rows={1}
              />
            </div>
            <button
              onClick={() => handleSend(inputValue)}
              aria-label="Send question" disabled={!inputValue.trim()}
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
