import { accountStore } from "../../auth/account";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  ArrowLeft, Upload, Clock, CheckCircle2, 
  FileText, Camera, BookOpen, Send, X, Image as ImageIcon,
  ChevronRight
} from "lucide-react";
import { toast } from "sonner";

type Assignment = {
  id: string;
  title: string;
  subject: string;
  due: string;
  status: "pending" | "completed";
  description?: string;
  color: string;
  submitted?: string;
  grade?: string;
};

export function AssignmentsPage({ onBack, userRole = "child", userId, userName }: { onBack: () => void, userRole?: string | null, userId?: string | null, userName?: string | null }) {
  const [activeTab, setActiveTab] = useState("pending");
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [textSubmission, setTextSubmission] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [pendingAssignments, setPendingAssignments] = useState<Assignment[]>([]);
  const [completedAssignments, setCompletedAssignments] = useState<Assignment[]>([]);

  // Load from local storage
  useEffect(() => {
    const loadData = () => {
      let saved = accountStore.getItem('kinzo_assignments');
      if (!saved) {
        // Initialize with default data
        const defaultAssignments = [
          {
            id: "assign-1",
            title: "Newton's Laws Lab Report",
            subject: "Physics",
            due: "Tomorrow, 8:00 AM",
            description: "Write down your observations from the pendulum experiment and calculate the gravitational constant.",
            totalMarks: "50",
            color: "indigo",
            createdAt: new Date().toISOString(),
            submissions: []
          },
          {
            id: "assign-2",
            title: "History Essay on WW2",
            subject: "History",
            due: "Last week",
            description: "Write a 500 word essay on the causes of World War 2.",
            totalMarks: "100",
            color: "orange",
            createdAt: new Date().toISOString(),
            submissions: [
              {
                studentId: userId || 'STD-1042',
                studentName: userName || "David Smith",
                submittedAt: "Yesterday, 4:30 PM",
                textSubmission: "World War II, also known as the Second World War, was a global conflict that lasted from 1939 to 1945. The vast majority of the world's countries fought...",
                fileName: "history_essay.pdf",
                mark: "95",
                feedback: "Excellent historical analysis!"
              }
            ]
          }
        ];
        accountStore.setItem('kinzo_assignments', JSON.stringify(defaultAssignments));
        saved = JSON.stringify(defaultAssignments);
      }
      
      if (saved) {
        const allAssignments: any[] = JSON.parse(saved);
        const currentUserId = userId || 'STD-1042';
        
        const pending: Assignment[] = [];
        const completed: Assignment[] = [];
        
        allAssignments.forEach(a => {
          const submission = a.submissions?.find((s: any) => s.studentId === currentUserId);
          const mapped: Assignment = {
            id: a.id,
            title: a.title,
            subject: a.subject,
            due: a.due,
            status: submission ? "completed" : "pending",
            color: a.color,
            description: a.description,
            submitted: submission ? submission.submittedAt : undefined,
            grade: submission?.mark ? `${submission.mark}/${a.totalMarks}` : (submission ? "Pending" : undefined)
          };
          
          if (submission) {
            completed.push(mapped);
          } else {
            pending.push(mapped);
          }
        });
        
        setPendingAssignments(pending);
        setCompletedAssignments(completed);
      }
    };
    
    loadData();
    window.addEventListener('storage', loadData);
    return () => window.removeEventListener('storage', loadData);
  }, [userId]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!textSubmission.trim() && !selectedFile) {
      toast.error("Please add some text or upload a file to submit.");
      return;
    }

    setIsUploading(true);

    // Simulate API call and save to local storage
    await new Promise(resolve => setTimeout(resolve, 1500));

    const saved = accountStore.getItem('kinzo_assignments');
    if (saved && selectedAssignment) {
      const allAssignments: any[] = JSON.parse(saved);
      const currentUserId = userId || 'STD-1042';
      const currentUserName = userName || 'David Smith';
      
      const updatedAssignments = allAssignments.map(a => {
        if (a.id === selectedAssignment.id) {
          const newSubmission = {
            studentId: currentUserId,
            studentName: currentUserName,
            submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
            textSubmission: textSubmission,
            fileName: selectedFile ? selectedFile.name : undefined
          };
          return {
            ...a,
            submissions: [...(a.submissions || []), newSubmission]
          };
        }
        return a;
      });
      
      accountStore.setItem('kinzo_assignments', JSON.stringify(updatedAssignments));
      // Trigger storage event manually for same-window updates
      window.dispatchEvent(new Event('storage'));
    }

    toast.success("Assignment submitted successfully!");

    setIsUploading(false);
    setSelectedAssignment(null);
    setTextSubmission("");
    setSelectedFile(null);
  };

  const subjectColors: Record<string, { bg: string; text: string; gradient: string }> = {
    blue: { bg: "bg-blue-100", text: "text-blue-700", gradient: "from-blue-400 to-cyan-300" },
    indigo: { bg: "bg-indigo-100", text: "text-indigo-700", gradient: "from-indigo-500 to-purple-400" },
    emerald: { bg: "bg-emerald-100", text: "text-emerald-700", gradient: "from-emerald-400 to-teal-300" },
    orange: { bg: "bg-orange-100", text: "text-orange-700", gradient: "from-orange-400 to-amber-300" },
    rose: { bg: "bg-rose-100", text: "text-rose-700", gradient: "from-rose-400 to-pink-300" },
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-b-[30%] blur-3xl -z-10" />
      <div className="absolute top-40 -left-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl -z-10" />
      <div className="absolute top-60 -right-20 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl -z-10" />

      {/* Header */}
      <div className="px-4 py-5 backdrop-blur-md bg-white/40 sticky top-0 z-20 border-b border-white/60 flex items-center gap-4 shadow-sm">
        <Button variant="ghost" size="icon" onClick={() => selectedAssignment ? setSelectedAssignment(null) : onBack()} className="rounded-full bg-white/50 hover:bg-white/80 transition-all">
          <ArrowLeft className="w-5 h-5 text-slate-700" />
        </Button>
        <div>
          <h1 className="font-extrabold text-xl text-slate-800 tracking-tight">
            {selectedAssignment ? "Submit Work" : "Assignments Hub"}
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            {selectedAssignment ? selectedAssignment.subject : "Track and submit your tasks"}
          </p>
        </div>
      </div>

      <div className="p-4 max-w-2xl mx-auto pb-24">
        <AnimatePresence mode="wait">
          {!selectedAssignment ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Tabs defaultValue="pending" className="w-full" onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 mb-8 p-1 bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl shadow-sm">
                  <TabsTrigger value="pending" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-indigo-600 transition-all">
                    Due ({pendingAssignments.length})
                  </TabsTrigger>
                  <TabsTrigger value="completed" className="rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-indigo-600 transition-all">
                    Completed
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="pending" className="space-y-4 outline-none">
                  {pendingAssignments.length === 0 ? (
                    <div className="text-center py-12 px-4 glass-card rounded-3xl">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-green-500" />
                      </div>
                      <h3 className="font-bold text-lg text-slate-800 mb-1">All caught up!</h3>
                      <p className="text-slate-500 text-sm">You have no pending assignments right now.</p>
                    </div>
                  ) : (
                    pendingAssignments.map((assignment, index) => (
                      <motion.div
                        key={assignment.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        onClick={() => setSelectedAssignment(assignment)}
                        className="group cursor-pointer"
                      >
                        <div className="relative overflow-hidden rounded-3xl bg-white/60 backdrop-blur-xl border border-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
                          {/* Left Color Accent */}
                          <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${subjectColors[assignment.color]?.gradient || 'from-gray-400 to-gray-300'}`} />
                          
                          <div className="flex justify-between items-start pl-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${subjectColors[assignment.color]?.bg || 'bg-gray-100'} ${subjectColors[assignment.color]?.text || 'text-gray-700'}`}>
                                  {assignment.subject}
                                </span>
                                <span className="flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                                  <Clock className="w-3 h-3" />
                                  {assignment.due}
                                </span>
                              </div>
                              <h3 className="font-bold text-slate-800 text-lg mb-1 group-hover:text-indigo-600 transition-colors">
                                {assignment.title}
                              </h3>
                              <p className="text-sm text-slate-500 line-clamp-1">
                                {assignment.description}
                              </p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-indigo-100 group-hover:scale-110 transition-all">
                              <ChevronRight className="w-5 h-5 text-indigo-500" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </TabsContent>

                <TabsContent value="completed" className="space-y-4 outline-none">
                  {completedAssignments.map((assignment, index) => (
                    <motion.div
                      key={assignment.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <div className="relative overflow-hidden rounded-3xl bg-white/40 backdrop-blur-md border border-white/60 p-5 shadow-sm opacity-80">
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-green-400" />
                        <div className="flex justify-between items-start pl-2">
                          <div>
                            <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 mb-2 inline-block">
                              {assignment.subject}
                            </span>
                            <h3 className="font-bold text-slate-700 text-lg mb-1 line-through decoration-slate-300">
                              {assignment.title}
                            </h3>
                            <div className="flex items-center text-xs text-slate-500 gap-1.5 mt-2 font-medium">
                              <CheckCircle2 className="w-4 h-4 text-green-500" />
                              Submitted: {assignment.submitted}
                            </div>
                          </div>
                          <div className="text-right">
                            {assignment.grade !== "Pending" ? (
                              <div className="inline-flex flex-col items-center justify-center bg-green-50 border border-green-200 text-green-700 w-12 h-12 rounded-xl">
                                <span className="text-[10px] uppercase font-bold opacity-70">Grade</span>
                                <span className="font-extrabold text-lg leading-none">{assignment.grade}</span>
                              </div>
                            ) : (
                              <span className="inline-block px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">
                                Grading...
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </TabsContent>
              </Tabs>
            </motion.div>
          ) : (
            <motion.div
              key="submission"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Assignment Details Card */}
              <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${subjectColors[selectedAssignment.color]?.gradient || 'from-gray-400 to-gray-300'} flex items-center justify-center text-white shadow-inner`}>
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-bold text-xl text-slate-800">{selectedAssignment.title}</h2>
                    <span className={`text-sm font-semibold ${subjectColors[selectedAssignment.color]?.text || 'text-gray-600'}`}>
                      {selectedAssignment.subject}
                    </span>
                  </div>
                </div>
                
                <div className="bg-white/50 rounded-2xl p-4 border border-white mb-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Instructions</h4>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {selectedAssignment.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm font-medium text-amber-600 bg-amber-50 w-fit px-3 py-1.5 rounded-lg">
                  <Clock className="w-4 h-4" />
                  Due: {selectedAssignment.due}
                </div>
              </div>

              {/* Submission Area */}
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-800 px-2 flex items-center gap-2">
                  <Send className="w-5 h-5 text-indigo-500" />
                  Your Submission
                </h3>

                {/* Text Input */}
                <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-2 shadow-sm">
                  <Textarea 
                    placeholder="Type your answer here..."
                    className="min-h-[120px] bg-transparent border-0 shadow-none focus-visible:ring-0 resize-none text-slate-700 placeholder:text-slate-400 text-base p-4"
                    value={textSubmission}
                    onChange={(e) => setTextSubmission(e.target.value)}
                  />
                </div>

                {/* OR divider */}
                <div className="flex items-center gap-4 px-4 py-2">
                  <div className="h-px bg-slate-200 flex-1"></div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">AND / OR</span>
                  <div className="h-px bg-slate-200 flex-1"></div>
                </div>

                {/* File/Photo Upload */}
                <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-5 shadow-sm">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    onChange={handleFileSelect}
                    accept="image/*,.pdf,.doc,.docx"
                  />
                  
                  {selectedFile ? (
                    <div className="flex items-center justify-between bg-indigo-50 border border-indigo-100 p-4 rounded-2xl">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
                          {selectedFile.type.includes('image') ? (
                            <ImageIcon className="w-5 h-5 text-indigo-600" />
                          ) : (
                            <FileText className="w-5 h-5 text-indigo-600" />
                          )}
                        </div>
                        <div className="truncate">
                          <p className="text-sm font-bold text-slate-800 truncate">{selectedFile.name}</p>
                          <p className="text-xs text-slate-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => setSelectedFile(null)} className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full shrink-0">
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <Button 
                        variant="outline" 
                        className="h-24 rounded-2xl border-dashed border-2 border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50 flex flex-col gap-2 bg-white/50"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Camera className="w-6 h-6 text-indigo-500" />
                        <span className="text-xs font-semibold text-slate-600 whitespace-normal text-center leading-tight">Take Photo or Upload Image</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-24 rounded-2xl border-dashed border-2 border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 flex flex-col gap-2 bg-white/50"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload className="w-6 h-6 text-blue-500" />
                        <span className="text-xs font-semibold text-slate-600 whitespace-normal text-center leading-tight">Upload Document (PDF/Doc)</span>
                      </Button>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <Button 
                  onClick={handleSubmit}
                  disabled={isUploading || (!textSubmission.trim() && !selectedFile)}
                  className="w-full h-14 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-lg shadow-lg shadow-indigo-200 transition-all mt-6 border-0"
                >
                  {isUploading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Uploading...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Upload and send to teacher
                    </div>
                  )}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
