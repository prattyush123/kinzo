import {usePublishedMarks} from "../components/usePublishedMarks";
import {familyRooms} from "../../auth/family";
import {useLearning} from "../contexts/LearningContext";
import { api,write,accountStore } from "../../auth/account";
import { User, Edit, Smartphone, Heart, GraduationCap, LogOut, ChevronRight, Target, ShieldCheck, MapPin, CheckCircle2, Award, Camera, Link as LinkIcon, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNavbar } from '../components/BottomNavbar';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';


interface ProfilePageProps {
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  userName?: string | null;
  userEmail?: string | null;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function ProfilePage({ onTabChange, onLogout, userName, userEmail }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [logoutConfirm, setLogoutConfirm] = useState(false);
  const inviteCode=accountStore.getItem("student-code")||"";
  const copyCode = () => {
    if (inviteCode) {
      try {
        // Try modern Clipboard API first
        navigator.clipboard.writeText(inviteCode).then(() => {
          toast.success("Invite code copied!");
        }).catch(() => {
          // Fallback method
          fallbackCopy(inviteCode);
        });
      } catch (err) {
        // Fallback for browsers that don't support Clipboard API
        fallbackCopy(inviteCode);
      }
    }
  };

  const fallbackCopy = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      toast.success("Invite code copied!");
    } catch (err) {
      toast.error("Failed to copy code");
    }
    document.body.removeChild(textArea);
  };

  const {subjects}=useLearning();
  const lessons=subjects.flatMap(s=>s.courses.flatMap(c=>c.lessons));
  const [info,setInfo]=useState(()=>JSON.parse(accountStore.getItem("student-info")||'{"location":"","grade":""}'));
  const [draft,edit]=useState(info);
  const [links,setLinks]=useState<any[]>([]);
  const room=familyRooms()[0]?.room;
  const [problem,show]=useState("");
  const refresh=()=>api("school/links",{room}).then(data=>{setLinks(data);show("")}).catch(()=>show("Unable to refresh connections"));
  useEffect(()=>{void refresh()},[room]);
  const {rows}=usePublishedMarks();
  const profileData={...info,grade:rows.find(r=>r.category==="Enrolment")?.details||info.grade,name:userName||"Student",avatar:userName?.trim()[0]?.toUpperCase()||"K"};
  const loginDetails=[
    {label:"Sign-in ID",value:userEmail||"Unavailable",icon:User,color:"text-sky-700",bg:"bg-sky-50"},
    {label:"Location",value:info.location||"Not provided",icon:MapPin,color:"text-teal-700",bg:"bg-teal-50"},
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 relative overflow-hidden">
      {/* Animated Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-20%] w-[70vw] h-[70vw] bg-gradient-to-br from-[#4CA1D9]/20 to-transparent rounded-full blur-3xl opacity-70 mix-blend-multiply animate-blob" />
      <div className="absolute top-[20%] right-[-20%] w-[60vw] h-[60vw] bg-gradient-to-bl from-[#88BCA1]/20 to-transparent rounded-full blur-3xl opacity-70 mix-blend-multiply animate-blob animation-delay-2000" />
      <div className="absolute bottom-[-10%] left-[10%] w-[50vw] h-[50vw] bg-gradient-to-tr from-[#FFD166]/20 to-transparent rounded-full blur-3xl opacity-60 mix-blend-multiply animate-blob animation-delay-4000" />

      <div className="max-w-lg mx-auto relative z-10">
        {/* Glassmorphic Header */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative overflow-hidden bg-white/60 backdrop-blur-xl border-b border-white/40 p-8 pb-20 rounded-b-[40px] shadow-lg mb-6 group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4CA1D9]/10 to-[#88BCA1]/10" />
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="text-slate-800">
              <h1 className="text-3xl font-extrabold tracking-tight">My Profile</h1>
              <p className="text-sm font-medium text-slate-500 mt-0.5 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#88BCA1]" /> Student account
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Edit profile" onClick={() => {edit(info);setIsEditing(!isEditing)}}
              className="bg-white p-3.5 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-100 text-[#4CA1D9]"
            >
              <Edit className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="px-6 -mt-16 space-y-6"
        >
          {/* Main Profile Card */}
          <motion.div variants={itemVariants}>
            <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-6 shadow-xl border border-white relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-[#4CA1D9]/10 to-[#88BCA1]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex items-center gap-5 relative z-10">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="relative cursor-pointer"
                >
                  <div className="bg-gradient-to-br from-[#FFD166] to-[#FF9F1C] w-24 h-24 rounded-[28px] flex items-center justify-center text-5xl shadow-lg border-4 border-white relative overflow-hidden group/avatar">
                    <span className="group-hover/avatar:scale-110 transition-transform duration-300">{profileData.avatar}</span>
                  </div>
                </motion.div>
                
                <div className="flex-1">
                  <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">{profileData.name}</h2>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">Student</span>
                    <span className="bg-[#4CA1D9]/10 text-[#4CA1D9] px-2 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">{profileData.grade||"Grade not set"}</span>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {isEditing && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 border-t border-slate-100">
                      <div className="space-y-3 mb-4">
                        <input type="text" aria-label="Grade" maxLength={32} placeholder="Grade or class" value={draft.grade} onChange={e=>edit({...draft,grade:e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#4CA1D9]" />
                        <input type="text" aria-label="Location" maxLength={80} placeholder="Location (optional)" value={draft.location} onChange={e=>edit({...draft,location:e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#4CA1D9]" />
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={async()=>{try{await write("student-info",JSON.stringify(draft));setInfo(draft);setIsEditing(false);toast.success("Profile saved")}catch{toast.error("Save failed. Retry with Save Changes.")}}}
                        className="w-full bg-gradient-to-r from-[#4CA1D9] to-[#3A86FF] text-white py-3.5 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-5 h-5" /> Save Changes
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Connection Status Card */}
          <motion.div variants={itemVariants}>
            <div className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80">
              <h3 className="text-slate-800 font-extrabold tracking-tight mb-5 flex items-center gap-2 text-lg">
                <div className="bg-[#88CFA3]/10 p-1.5 rounded-xl">
                  <LinkIcon className="w-5 h-5 text-[#88CFA3]" />
                </div>
                School Connection
              </h3>
              
                <div className="space-y-4">
                  <p className="text-sm text-slate-500 font-medium">Share this code with your parent or teacher to connect your school record.</p>
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Invite Code</p>
                      <p className="text-2xl font-black text-slate-800 font-mono tracking-widest">{inviteCode || "------"}</p>
                    </div>
                    <button 
                      onClick={copyCode}
                      className="p-3 bg-white hover:bg-slate-100 rounded-xl shadow-sm border border-slate-200 transition-colors"
                    >
                      <Copy className="w-5 h-5 text-slate-600" />
                    </button>
                  </div>
                </div>

            </div>
          </motion.div>

          <section className="rounded-3xl bg-white p-5 shadow-sm">
            <h2 className="text-lg font-bold">Connected accounts</h2>
            {problem&&<button role="alert" onClick={refresh}>{problem} · Retry</button>}
            {links.map(link=><div key={link.owner} className="mt-3 flex items-center justify-between gap-3">
              <span>{link.name} · {link.role}</span>
              <button className="rounded-xl bg-rose-50 p-3 font-semibold text-rose-800" onClick={async()=>{
                if(!confirm("Block this account from future access? It cannot reconnect with the student code. Previously downloaded data cannot be recalled."))return;
                try{await api("school/revoke",{room,target:link.owner,role:link.role});await refresh()}catch{show("Could not disconnect")}
              }}>Disconnect</button>
            </div>)}
            <p className="mt-4 text-sm text-slate-600">{lessons.filter(l=>l.completed).length} of {lessons.length} lessons completed</p>
          </section>
          {/* Login Details */}
          <motion.div variants={itemVariants}>
            <div className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80">
              <h3 className="text-slate-800 font-extrabold tracking-tight mb-5 flex items-center gap-2 text-lg">
                <div className="bg-[#4CA1D9]/10 p-1.5 rounded-xl">
                  <User className="w-5 h-5 text-[#4CA1D9]" />
                </div>
                Account Details
              </h3>
              <div className="space-y-2">
                {loginDetails.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div 
                      key={index} 
                      whileHover={{ x: 5, backgroundColor: "rgba(255,255,255,0.9)" }}
                      className="flex items-center justify-between p-3 rounded-2xl transition-colors cursor-default"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`${item.bg} p-2.5 rounded-[14px]`}>
                          <Icon className={`w-5 h-5 ${item.color}`} />
                        </div>
                        <div>
                          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{item.label}</p>
                          <p className="text-slate-800 font-extrabold text-sm">{item.value}</p>
                        </div>
                      </div>
                      {isEditing && (
                        <motion.button whileHover={{ scale: 1.1 }} className="p-2 bg-slate-100 rounded-full text-slate-400 hover:text-[#4CA1D9] transition-colors">
                          <Edit className="w-4 h-4" />
                        </motion.button>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Multi-step Interactive Logout Button */}
          <motion.div variants={itemVariants} className="pt-4 pb-8">
            <AnimatePresence mode="wait">
              {!logoutConfirm ? (
                <motion.button
                  key="logout-btn"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setLogoutConfirm(true)}
                  className="w-full bg-white border border-slate-200 rounded-[24px] p-4 shadow-sm flex items-center justify-center gap-3 text-slate-600 hover:text-[#EF233C] transition-colors group"
                >
                  <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <span className="font-bold">Log Out</span>
                </motion.button>
              ) : (
                <motion.div
                  key="logout-confirm"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex gap-3"
                >
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setLogoutConfirm(false)}
                    className="flex-1 bg-slate-100 text-slate-600 font-bold py-4 rounded-[24px]"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onLogout}
                    className="flex-1 bg-gradient-to-r from-[#EF233C] to-[#D90429] text-white font-bold py-4 rounded-[24px] shadow-lg flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-5 h-5" /> Confirm
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <BottomNavbar activeTab="profile" onTabChange={onTabChange} />
      </div>
    </div>
  );
}
