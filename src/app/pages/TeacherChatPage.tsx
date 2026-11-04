import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Send, Paperclip, Smile } from "lucide-react";
import { useERP } from "../contexts/ERPContext";

interface TeacherChatPageProps {
  teacher: any;
  onBack: () => void;
}

export function TeacherChatPage({ teacher, onBack }: TeacherChatPageProps) {
  const { messages: allMessages, addMessage } = useERP();
  const teacherId = teacher?.teacherId || 'teacher-unknown';
  const teacherName = teacher?.teacher || "Teacher";
  
  // Filter messages for this teacher
  const teacherMessages = allMessages
    .filter(msg => msg.teacherId === teacherId)
    .map(msg => ({
      id: msg.id,
      text: msg.text,
      sender: msg.sender,
      time: formatTime(msg.timestamp),
    }));
  
  const [inputText, setInputText] = useState("");
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    // Add message to context
    addMessage({
      teacherId,
      teacherName,
      studentId: 'student-1',
      text: inputText,
      sender: 'parent',
      read: true,
    });
    
    setInputText("");
  };
  
  function formatTime(timestamp: string) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  }

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [allMessages]);

  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm z-10 flex items-center gap-3">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-soft-blue flex items-center justify-center text-calm-blue font-bold text-lg">
            {teacherName.charAt(0)}
          </div>
          <div>
            <h2 className="font-bold text-gray-800 leading-tight">{teacherName}</h2>
            <span className="text-xs text-sage-green font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sage-green"></span> Online
            </span>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="text-center text-xs text-gray-400 mb-6">Today</div>
        
        {teacherMessages.map((msg) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id}
            className={`flex ${msg.sender === 'parent' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
              msg.sender === 'parent' 
                ? 'bg-calm-blue text-white rounded-tr-sm shadow-sm' 
                : 'bg-white text-gray-800 rounded-tl-sm shadow-sm border border-gray-100'
            }`}>
              <p className="text-sm">{msg.text}</p>
              <div className={`text-[10px] mt-1 text-right ${msg.sender === 'parent' ? 'text-white/70' : 'text-gray-400'}`}>
                {msg.time}
              </div>
            </div>
          </motion.div>
        ))}
        <div ref={endOfMessagesRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white p-4 border-t border-gray-100">
        <div className="flex items-center gap-2 bg-gray-50 rounded-full p-1 pl-4 pr-1 border border-gray-200 focus-within:border-calm-blue focus-within:ring-1 focus-within:ring-calm-blue/30 transition-all">
          <button className="text-gray-400 hover:text-calm-blue transition-colors">
            <Smile className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-transparent border-none outline-none text-sm py-2 px-2 text-gray-700 placeholder:text-gray-400"
          />
          <button className="text-gray-400 hover:text-calm-blue transition-colors p-2">
            <Paperclip className="w-5 h-5" />
          </button>
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="w-9 h-9 rounded-full bg-calm-blue flex items-center justify-center text-white disabled:opacity-50 disabled:bg-gray-300 transition-colors"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}