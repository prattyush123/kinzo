import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  UserCog,
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  Github,
  Chrome,
  Sparkles,
  AlertCircle,
  XCircle,
} from "lucide-react";
import kinzoLogo from "figma:asset/4eb2c8a311bc05effbb5234b6acdc4b98c648cea.png";
import {signIn, type Profile} from "../../auth/account";
type Role = "child" | "parent" | "admin";
export function LoginPage({onLogin}: {onLogin:(profile:Profile)=>void}) {
  const [isLogin,setIsLogin]=useState(true);
  const [fullName,setFullName]=useState("");
  const [invite,setInvite]=useState("");
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");
  const [role,setRole]=useState<Role>("child");
  const [isLoading,setIsLoading]=useState(false);
  const [isHovered,setIsHovered]=useState(false);
  const [error,setError]=useState("");
  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    setError("");
    try { onLogin(await signIn(username,password,!isLogin,role,fullName,invite)); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to sign in"); }
    finally { setIsLoading(false); }
  }
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-50">
      {/* Background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-[#5EB8F5]/30 to-transparent blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-tl from-[#A8E6CF]/40 to-transparent blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-gradient-to-bl from-[#FFD97D]/20 to-transparent blur-[100px]" />
        <motion.div
          animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-72 h-72 border-[2px] border-[#5EB8F5]/20 rounded-full"
        />
        <motion.div
          animate={{ y: [0, 40, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] border-[2px] border-[#A8E6CF]/30 rounded-[100px] rotate-45"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[1100px] z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 p-6"
      >
        {/* Left — Branding */}
        <div className="hidden lg:flex flex-col justify-center text-slate-800 p-8">
          <motion.div variants={itemVariants} className="mb-8">
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-[32px] inline-block shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white mb-10">
              <img src={kinzoLogo} alt="Kinzo Logo" className="w-64 h-auto" />
            </div>
            <h1 className="text-5xl font-extrabold mb-6 leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4CA1D9] to-[#6EB88D]">
                Designed to Empower
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-light max-w-md">
              A colorful, secure space for children to learn and grow, giving parents complete peace of mind.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-700 bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-white shadow-sm w-max">
                <div className="p-3 rounded-full bg-gradient-to-br from-[#5EB8F5]/20 to-[#5EB8F5]/10 text-[#4CA1D9] shadow-inner">
                  <ShieldCheck size={24} />
                </div>
                <span className="font-medium text-lg">Encrypted account records</span>
              </div>
              <div className="flex items-center gap-4 text-slate-700 bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-white shadow-sm w-max">
                <div className="p-3 rounded-full bg-gradient-to-br from-[#A8E6CF]/30 to-[#A8E6CF]/10 text-[#6EB88D] shadow-inner">
                  <Sparkles size={24} />
                </div>
                <span className="font-medium text-lg">Personalized learning journeys</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right — Auth form */}
        <motion.div
          variants={itemVariants}
          className="bg-white/70 backdrop-blur-xl border border-white rounded-[40px] p-8 md:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-80" />

          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
              {isLogin ? "Welcome back" : "Create account"}
            </h2>
            {true && (
              <div className="flex bg-slate-100/80 backdrop-blur-md rounded-full p-1.5 border border-slate-200 shadow-inner">
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                    isLogin ? "bg-white text-[#4CA1D9] shadow-sm" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                    !isLogin ? "bg-white text-[#6EB88D] shadow-sm" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Role picker */}
            <AnimatePresence mode="popLayout">
              {(
                <motion.div
                  key="role-picker"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3"
                >
                  <label className="text-sm font-bold text-slate-700 ml-1">I am a...</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(["child", "parent","admin"] as Role[]).map((r) => {
                      const active = role === r;
                      const styles: Record<Role, string> = {
                        admin: active ? "bg-teal-50 text-teal-800 border-teal-500" : "bg-white text-slate-500 border-slate-100",
                        child: active
                          ? "bg-gradient-to-br from-[#5EB8F5]/10 to-[#F0F9FF] border-[#5EB8F5] text-[#4CA1D9] shadow-sm"
                          : "bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:bg-slate-50",
                        parent: active
                          ? "bg-gradient-to-br from-[#A8E6CF]/20 to-[#F0FDF4] border-[#88CFA3] text-[#6EB88D] shadow-sm"
                          : "bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:bg-slate-50",
                      };
                      return (
                        <motion.button
                          key={r}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`flex flex-col items-center justify-center gap-3 p-4 rounded-[20px] transition-all border-2 ${styles[r]}`}
                        >
                          {r === "child" ? (
                            <User className="w-7 h-7" />
                          ) : (
                            <UserCog className="w-7 h-7" />
                          )}
                          <span className="font-bold text-xs capitalize">{r}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!isLogin && <label className="block font-bold text-slate-700">Full Name<input className="block w-full rounded-[20px] border-2 border-slate-100 bg-white p-4" name="fullName" required maxLength={100} value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Enter your name"/></label>}
            {!isLogin && role==="admin" && <label className="block font-bold text-slate-700">Admin invitation<input className="block w-full rounded-[20px] border-2 border-slate-100 bg-white p-4" name="invite" type="password" required value={invite} onChange={e=>setInvite(e.target.value)} /></label>}
            {/* Email */}
            <div className="space-y-2 pt-2">
              <label className="text-sm font-bold text-slate-700 ml-1">{isLogin?"Email or username":"Email"}</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-[#4CA1D9] transition-colors" />
                <input
                  type={isLogin?"text":"email"} name="handle" autoComplete="username" required minLength={3} maxLength={218}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={isLogin?"Enter your email or username":"Enter your email"}
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-[20px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#5EB8F5]/50 focus:ring-4 focus:ring-[#5EB8F5]/10 transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Password */}
            <AnimatePresence mode="popLayout">
              {true && (
                <motion.div
                  key="password-field"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 pt-2"
                >
                  <div className="flex justify-between items-center ml-1">
                    <label className="text-sm font-bold text-slate-700">Password</label>
                    
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-[#4CA1D9] transition-colors" />
                    <input
                      type="password" name="password" required minLength={isLogin?1:15} autoComplete={isLogin?"current-password":"new-password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-[20px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#5EB8F5]/50 focus:ring-4 focus:ring-[#5EB8F5]/10 transition-all shadow-sm"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit button */}
            <motion.button
              onHoverStart={() => !isLoading && setIsHovered(true)}
              onHoverEnd={() => !isLoading && setIsHovered(false)}
              whileHover={{ scale: isLoading ? 1 : 1.01 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-slate-900 font-extrabold text-lg py-4 rounded-[20px] shadow-[0_8px_20px_rgba(94,184,245,0.25)] hover:shadow-[0_12px_25px_rgba(168,230,207,0.35)] transition-all mt-8 border border-white/40 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span>
                {isLoading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
              </span>
              {!isLoading && (
                <motion.div animate={{ x: isHovered ? 6 : 0 }} transition={{ duration: 0.2 }}>
                  <ArrowRight className="w-6 h-6" />
                </motion.div>
              )}
            </motion.button>

            {!isLogin && <p>Use at least 15 characters. Keep your password safe to unlock your records.</p>}
            {error && <p role="alert" className="text-red-700">{error}</p>}
          </form>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-400 text-center font-medium leading-relaxed">
              Copyright &copy; 2026 Kinzo. All rights reserved.
              <br />
              Designed &amp; Developed by{" "}
              <span className="font-bold text-[#4CA1D9]">TeamKinzo</span>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
