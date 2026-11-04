import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import { 
  Users, MessageSquare, Timer, ArrowLeft, Send, 
  Sparkles, FileText, CheckCircle2, Play, Pause, RotateCcw
} from "lucide-react";

interface Message {
  id: string;
  user: string;
  avatar?: string;
  text: string;
  timestamp: string;
  isAi?: boolean;
}

export function StudyRoomPage({ onBack, userName = "Student" }: { onBack: () => void, userName?: string | null }) {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", user: "System", text: "Welcome to the Advanced Physics Study Room!", timestamp: "10:00 AM" },
    { id: "2", user: "Ava (AI)", text: "Hi! I'm Ava, your AI assistant. Mention me if you need help with concepts.", timestamp: "10:01 AM", isAi: true },
    { id: "3", user: "Rahul", text: "Has anyone understood the latest kinematics assignment?", timestamp: "10:05 AM" }
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [timerActive, setTimerActive] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const participants = [
    { name: userName || "You", status: "Focusing", color: "bg-green-500" },
    { name: "Rahul", status: "Active", color: "bg-blue-500" },
    { name: "Priya", status: "Away", color: "bg-yellow-500" },
    { name: "Ava (AI)", status: "Helper", color: "bg-purple-500" }
  ];

  useEffect(() => {
    let interval: any;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      user: userName || "You",
      text: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    
    if (newMessage.toLowerCase().includes("ava")) {
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          user: "Ava (AI)",
          isAi: true,
          text: `I saw you mentioned me! Based on the room context, kinematics involves the motion of objects. Do you want me to generate a quick summary of the formulas?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      }, 1500);
    }
    
    setNewMessage("");
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-white px-4 py-3 shadow-sm flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-bold text-lg leading-tight">Physics Collaboration</h1>
            <p className="text-xs text-muted-foreground">3 Students • 1 AI Assistant</p>
          </div>
        </div>
        <Badge variant="secondary" className="bg-green-100 text-green-700">
          <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
          Live Room
        </Badge>
      </div>

      <div className="flex-1 p-4 flex flex-col md:flex-row gap-4 max-w-6xl mx-auto w-full">
        {/* Left Column: Tools & Presence */}
        <div className="w-full md:w-1/3 flex flex-col gap-4">
          {/* Pomodoro Timer */}
          <Card className="border-none shadow-sm bg-gradient-to-br from-indigo-50 to-purple-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Timer className="w-4 h-4 text-indigo-500" />
                Group Focus Timer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-black text-center text-indigo-900 mb-4 tracking-tighter">
                {formatTime(timeLeft)}
              </div>
              <div className="flex justify-center gap-2">
                <Button 
                  size="sm" 
                  variant={timerActive ? "outline" : "default"}
                  onClick={() => setTimerActive(!timerActive)}
                  className={!timerActive ? "bg-indigo-600 hover:bg-indigo-700" : ""}
                >
                  {timerActive ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
                  {timerActive ? "Pause" : "Start"}
                </Button>
                <Button size="sm" variant="outline" onClick={() => { setTimeLeft(25 * 60); setTimerActive(false); }}>
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Active Participants */}
          <Card className="border-none shadow-sm flex-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" />
                Presence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {participants.map((p, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Avatar className="w-8 h-8 border-2 border-white shadow-sm">
                          <AvatarFallback className="bg-slate-200 text-xs">{p.name[0]}</AvatarFallback>
                        </Avatar>
                        <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${p.color}`}></span>
                      </div>
                      <span className="text-sm font-medium">{p.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{p.status}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Chat */}
        <Card className="flex-1 flex flex-col border-none shadow-sm h-[600px] md:h-auto">
          <CardHeader className="pb-2 border-b">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-slate-500" />
              Room Discussion
            </CardTitle>
          </CardHeader>
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50"
          >
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${msg.user === (userName || "You") ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-end gap-2 max-w-[85%]">
                    {msg.user !== (userName || "You") && (
                      <Avatar className="w-6 h-6 mb-1">
                        <AvatarFallback className={msg.isAi ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}>
                          {msg.isAi ? <Sparkles className="w-3 h-3" /> : msg.user[0]}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div className={`p-3 rounded-2xl ${
                      msg.isAi ? 'bg-purple-50 border border-purple-100 text-purple-900 rounded-bl-sm' :
                      msg.user === (userName || "You") ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-white border shadow-sm rounded-bl-sm'
                    }`}>
                      {msg.user !== (userName || "You") && (
                        <div className={`text-xs font-semibold mb-1 ${msg.isAi ? 'text-purple-600' : 'text-slate-500'}`}>
                          {msg.user}
                        </div>
                      )}
                      <p className="text-sm">{msg.text}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground mt-1 px-1">{msg.timestamp}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="p-3 border-t bg-white rounded-b-xl">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
              className="flex items-center gap-2"
            >
              <Button type="button" variant="ghost" size="icon" className="shrink-0 text-slate-400">
                <FileText className="w-4 h-4" />
              </Button>
              <Input 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message or mention @Ava..."
                className="rounded-full bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-indigo-500"
              />
              <Button 
                type="submit" 
                size="icon" 
                disabled={!newMessage.trim()}
                className="shrink-0 rounded-full bg-indigo-600 hover:bg-indigo-700"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
