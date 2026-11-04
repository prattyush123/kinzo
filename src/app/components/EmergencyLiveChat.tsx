import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Phone, MapPin, CheckCheck, Clock } from 'lucide-react';

interface EmergencyLiveChatProps {
  currentUserRole: 'child' | 'parent';
  onClose?: () => void;
}

interface Message {
  id: string;
  text: string;
  sender: 'child' | 'parent';
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
}

export function EmergencyLiveChat({ currentUserRole, onClose }: EmergencyLiveChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: currentUserRole === 'child' ? 'SOS Triggered. Location shared.' : 'David triggered an SOS alert. Location received.',
      sender: 'child',
      timestamp: new Date(Date.now() - 60000),
      status: 'read'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulate receiving a message from the other party
  useEffect(() => {
    const timer = setTimeout(() => {
      if (messages.length === 1) {
        setMessages(prev => [...prev, {
          id: '2',
          text: currentUserRole === 'child' ? 'David, are you okay? I am calling you now.' : 'Mom, I need help.',
          sender: currentUserRole === 'child' ? 'parent' : 'child',
          timestamp: new Date(),
          status: 'delivered'
        }]);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [messages, currentUserRole]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: currentUserRole,
      timestamp: new Date(),
      status: 'sent'
    };
    setMessages(prev => [...prev, newMsg]);
    setInputValue('');

    // Simulate status update
    setTimeout(() => {
      setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, status: 'delivered' } : m));
    }, 1000);
    setTimeout(() => {
      setMessages(prev => prev.map(m => m.id === newMsg.id ? { ...m, status: 'read' } : m));
    }, 2500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl shadow-[0_0_40px_rgba(239,35,60,0.15)] border border-red-100 overflow-hidden flex flex-col h-[400px] mt-6 relative z-20"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-red-500 p-4 text-white flex items-center justify-between shadow-md z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md font-bold">
              {currentUserRole === 'child' ? '👨‍👩‍👦' : '👦'}
            </div>
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-400 border-2 border-red-500 rounded-full animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Emergency Live Chat</h3>
            <p className="text-xs text-red-100 font-medium tracking-wide">
              {currentUserRole === 'child' ? 'Parents are online' : 'David is online'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
            <Phone className="w-4 h-4 text-white" />
          </button>
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
            <MapPin className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
        <div className="text-center mb-6">
          <span className="bg-red-100 text-red-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            High Priority Connection Established
          </span>
        </div>
        
        {messages.map((msg) => {
          const isMe = msg.sender === currentUserRole;
          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                <div className={`px-4 py-2.5 rounded-2xl shadow-sm text-sm font-medium ${
                  isMe 
                    ? 'bg-red-500 text-white rounded-tr-sm' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-sm'
                }`}>
                  {msg.text}
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 px-1">
                  <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {isMe && (
                    <CheckCheck className={`w-3 h-3 ${msg.status === 'read' ? 'text-blue-500' : 'text-slate-300'}`} />
                  )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 bg-white border-t border-slate-100 flex items-end gap-2">
        <div className="flex-1 bg-slate-100 rounded-2xl relative">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type your message..."
            className="w-full bg-transparent border-none focus:ring-0 resize-none py-3 px-4 text-sm font-medium"
            rows={1}
          />
        </div>
        <button 
          onClick={handleSend}
          disabled={!inputValue.trim()}
          className="w-11 h-11 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white rounded-full flex items-center justify-center shrink-0 transition-all active:scale-95 shadow-md"
        >
          <Send className="w-5 h-5 ml-1" />
        </button>
      </div>
    </motion.div>
  );
}