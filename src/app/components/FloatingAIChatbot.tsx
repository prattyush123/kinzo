import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, X, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { findAnswer, quickQuestions } from '../data/aiKnowledgeBase';
import { ScrollArea } from './ui/scroll-area';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ava';
  timestamp: Date;
}

interface FloatingAIChatbotProps {
  isEmergency?: boolean;
  onClick?: () => void;
}

export function FloatingAIChatbot({ isEmergency = false, onClick }: FloatingAIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: isEmergency 
        ? '🚨 Emergency mode activated. I\'m here to help you stay calm. What do you need?'
        : '👋 Hi David! I\'m Ava, your AI learning companion. I can help with all your CBSE subjects (Math, Science, Computer Science, English, History, Art & more), study tips, and even mental health support. What\'s on your mind today? 💙',
      sender: 'ava',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking and respond
    setTimeout(() => {
      const answer = findAnswer(inputValue);
      const avaMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: answer,
        sender: 'ava',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, avaMessage]);
      setIsTyping(false);
    }, 800);
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (onClick) onClick();
              else if (isEmergency) setIsOpen(true);
              else window.dispatchEvent(new CustomEvent('open-ai-chat'));
            }}
            className="fixed bottom-24 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-[#3A86FF] to-[#A7C7A9] shadow-2xl flex items-center justify-center"
          >
            <motion.div
              animate={{
                rotate: [0, -10, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            >
              <Bot className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF6B6B] rounded-full"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] max-w-md h-[70vh] max-h-[600px] bg-white rounded-[24px] shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-[#3A86FF] to-[#A7C7A9] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <motion.div
                    className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#06D6A0] rounded-full border-2 border-white"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                </div>
                <div>
                  <h3 className="text-white">Ava</h3>
                  <p className="text-xs text-white/80">Your AI Learning Buddy</p>
                </div>
              </div>
              <motion.button
                onClick={() => setIsOpen(false)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5 text-white" />
              </motion.button>
            </div>

            {/* Messages Area - Scrollable */}
            <div className="flex-1 relative bg-calm-gradient overflow-hidden">
              <ScrollArea className="h-full p-4">
                <div className="space-y-4 pb-2">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-[16px] p-3 ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-br from-[#3A86FF] to-[#5EA3FF] text-white'
                            : 'bg-white shadow-md text-gray-800'
                        }`}
                      >
                        {message.sender === 'ava' && (
                          <div className="flex items-center gap-2 mb-1">
                            <Sparkles className="w-3 h-3 text-calm-blue" />
                            <span className="text-xs text-gray-500">Ava</span>
                          </div>
                        )}
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </motion.div>
                  ))}

                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-white shadow-md rounded-[16px] p-3">
                        <div className="flex items-center gap-1">
                          <motion.div
                            className="w-2 h-2 bg-calm-blue rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                          />
                          <motion.div
                            className="w-2 h-2 bg-sage-green rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                          />
                          <motion.div
                            className="w-2 h-2 bg-warm-gold rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
            </div>

            {/* Quick Questions */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
                <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                  {quickQuestions.slice(0, 3).map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickQuestion(question)}
                      className="px-3 py-1 bg-gradient-to-br from-calm-blue/10 to-sage-green/10 text-calm-blue rounded-full text-xs whitespace-nowrap hover:from-calm-blue/20 hover:to-sage-green/20 transition-all"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-gray-100 bg-white">
              <div className="flex items-center gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 rounded-full"
                />
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="rounded-full bg-gradient-to-br from-[#3A86FF] to-[#A7C7A9] hover:from-[#2E6FDB] hover:to-[#8FB494]"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
