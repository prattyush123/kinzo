import { accountStore } from "../../auth/account";
import { User, Edit, Smartphone, Heart, GraduationCap, LogOut, ChevronRight, Target, ShieldCheck, MapPin, CheckCircle2, Award, Camera, Link as LinkIcon, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNavbar } from '../components/BottomNavbar';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { projectId, publicAnonKey } from "../utils/supabase/info";

import { supabase } from '../utils/supabase/client';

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
  const [inviteCode, setInviteCode] = useState("");
  const [isLinked, setIsLinked] = useState(false);
  
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const storedUser = accountStore.getItem("kinzo_current_user");
        if (!storedUser) return;
        const user = JSON.parse(storedUser);
        if (!user.id) return;
        
        // Fetch unique code from profile
        const { data: profile } = await supabase
          .from('profiles')
          .select('unique_code')
          .eq('id', user.id)
          .single();

        if (profile?.unique_code) {
          setInviteCode(profile.unique_code);
        } else {
          // If no code exists (older user), generate one and update
          const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
          let code = '';
          for (let i = 0; i < 8; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
          
          await supabase.from('profiles').update({ unique_code: code }).eq('id', user.id);
          setInviteCode(code);
        }

        // Check if linked to admin
        const { data: link } = await supabase
          .from('school_student_connections')
          .select('id')
          .eq('student_id', user.id)
          .single();

        if (link) {
          setIsLinked(true);
        }

      } catch (err) {
        console.log("Using default profile data");
      }
    };
    fetchProfileData();
  }, []);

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

  const profileData = {
    name: userName || 'David Johnson',
    age: 10,
    grade: '5th Grade',
    location: 'Muscat, Oman',
    avatar: '👦',
  };

  const loginDetails = [
    { label: 'Username', value: userEmail?.split('@')[0] || 'david.j2014', icon: User, color: 'text-[#4CA1D9]', bg: 'bg-[#4CA1D9]/10' },
    { label: 'Email', value: userEmail || 'david@kinzo.com', icon: Smartphone, color: 'text-[#88BCA1]', bg: 'bg-[#88BCA1]/10' },
    { label: 'Parent Contact', value: '+968 9123 4567', icon: Heart, color: 'text-[#EF233C]', bg: 'bg-[#EF233C]/10' },
    { label: 'Location', value: 'Muscat, Oman', icon: MapPin, color: 'text-[#FFD166]', bg: 'bg-[#FFD166]/20' },
  ];

  const healthData = [
    { label: 'Height', value: '4\'5" (135 cm)', icon: '📏', color: 'from-[#4CA1D9] to-[#3A86FF]' },
    { label: 'Weight', value: '75 lbs (34 kg)', icon: '⚖️', color: 'from-[#88BCA1] to-[#6D9B81]' },
    { label: 'Checkup', value: 'Jan 15, 2025', icon: '🏥', color: 'from-[#FFD166] to-[#FF9F1C]' },
    { label: 'Blood', value: 'O+', icon: '💉', color: 'from-[#EF233C] to-[#D90429]' },
  ];

  const learningSummary = [
    { label: 'Current Skill Path', value: 'Math & Science', icon: GraduationCap, color: 'text-[#4CA1D9]' },
    { label: 'Focus Score', value: '540 Points', icon: Target, color: 'text-[#FFD166]' },
    { label: 'Screen Time', value: '45 min/day avg', icon: Smartphone, color: 'text-[#88BCA1]' },
    { label: 'Learning Streak', value: '12 days 🔥', icon: Award, color: 'text-[#FF6B6B]' },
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
                <CheckCircle2 className="w-4 h-4 text-[#88BCA1]" /> Identity verified
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsEditing(!isEditing)}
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
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </motion.div>
                
                <div className="flex-1">
                  <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">{profileData.name}</h2>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">Age {profileData.age}</span>
                    <span className="bg-[#4CA1D9]/10 text-[#4CA1D9] px-2 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">{profileData.grade}</span>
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
                        <input type="text" defaultValue={profileData.name} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#4CA1D9]" />
                        <input type="text" defaultValue={profileData.location} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#4CA1D9]" />
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsEditing(false)}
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
                Parent Connection
              </h3>
              
              {isLinked ? (
                <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4 flex items-center gap-4">
                  <div className="bg-green-100 p-2 rounded-full">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Connected to Parent</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Your progress and safety alerts are being shared securely.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-slate-500 font-medium">Ask your parent to enter this code in their app to link your accounts.</p>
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
              )}
            </div>
          </motion.div>

          {/* Interactive Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
            {[
              { value: '12', label: 'Awards', color: 'text-[#FFD166]', bg: 'bg-[#FFD166]/10' },
              { value: '4', label: 'Skills', color: 'text-[#4CA1D9]', bg: 'bg-[#4CA1D9]/10' },
              { value: '98%', label: 'Health', color: 'text-[#88BCA1]', bg: 'bg-[#88BCA1]/10' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5, scale: 1.05 }}
                className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[24px] p-4 text-center shadow-sm cursor-pointer"
              >
                <div className={`inline-block ${stat.bg} p-2 rounded-xl mb-1`}>
                  <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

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

          {/* Health Data Parallax Grid */}
          <motion.div variants={itemVariants}>
            <h3 className="text-slate-800 font-extrabold tracking-tight mb-4 flex items-center gap-2 text-lg px-2">
              <div className="bg-[#EF233C]/10 p-1.5 rounded-xl">
                <Heart className="w-5 h-5 text-[#EF233C]" />
              </div>
              Health Vitals
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {healthData.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? -2 : 2 }}
                  className={`bg-gradient-to-br ${item.color} rounded-[28px] p-5 shadow-lg text-white relative overflow-hidden group cursor-pointer`}
                >
                  <div className="absolute top-[-20%] right-[-20%] w-24 h-24 bg-white/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
                  <div className="text-4xl mb-3 relative z-10 drop-shadow-md">{item.icon}</div>
                  <p className="text-[11px] font-bold text-white/80 uppercase tracking-wider relative z-10">{item.label}</p>
                  <p className="text-base font-extrabold mt-1 relative z-10">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Learning Summary Overview */}
          <motion.div variants={itemVariants}>
            <div className="bg-white/60 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80">
              <h3 className="text-slate-800 font-extrabold tracking-tight mb-5 flex items-center gap-2 text-lg">
                <div className="bg-[#88BCA1]/10 p-1.5 rounded-xl">
                  <GraduationCap className="w-5 h-5 text-[#88BCA1]" />
                </div>
                Learning Summary
              </h3>
              <div className="space-y-1">
                {learningSummary.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div 
                      key={index} 
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center justify-between p-3 rounded-2xl hover:bg-white shadow-sm border border-transparent hover:border-slate-100 transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${item.color}`} />
                        <span className="text-sm font-bold text-slate-600">{item.label}</span>
                      </div>
                      <span className="text-sm font-extrabold text-slate-800">{item.value}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Safety Card */}
          <motion.div variants={itemVariants}>
            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-[#88BCA1] to-[#6D9B81] rounded-[28px] p-6 shadow-xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] opacity-30" />
              <div className="relative z-10">
                <h4 className="text-white font-extrabold flex items-center gap-2 mb-2 text-lg">
                  <ShieldCheck className="w-6 h-6" /> Data Privacy & Safety
                </h4>
                <p className="text-white/90 text-sm font-medium leading-relaxed">
                  Your personal data is encrypted and only accessible to you and your parents. Kinzo keeps your identity completely secure.
                </p>
              </div>
            </motion.div>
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