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
import { toast } from "sonner";
import { supabase } from "../utils/supabase/client";
import { projectId, publicAnonKey } from "../utils/supabase/info";

// ─── Toast helpers ────────────────────────────────────────────────────────────

function showErrorToast(title: string, description: string) {
  toast.custom(() => (
    <div className="flex flex-row items-center gap-3 bg-white/95 backdrop-blur-xl border border-red-100 px-4 py-3.5 rounded-2xl shadow-[0_12px_40px_-10px_rgb(220,38,38,0.2)] min-w-[300px] animate-in slide-in-from-right-8 duration-300">
      <div className="bg-red-50 p-2 rounded-full text-red-500 shadow-inner border border-red-100/50">
        <XCircle className="w-5 h-5" />
      </div>
      <div className="flex flex-col">
        <span className="text-[13px] font-extrabold text-slate-800 tracking-tight">{title}</span>
        <span className="text-[12px] font-medium text-slate-500">{description}</span>
      </div>
    </div>
  ), { position: "top-right", duration: 3500 });
}

function showWarningToast(title: string, description: string) {
  toast.custom(() => (
    <div className="flex flex-row items-center gap-3 bg-white/95 backdrop-blur-xl border border-amber-100 px-4 py-3.5 rounded-2xl shadow-[0_12px_40px_-10px_rgb(245,158,11,0.2)] min-w-[300px] animate-in slide-in-from-right-8 duration-300">
      <div className="bg-amber-50 p-2 rounded-full text-amber-500 shadow-inner border border-amber-100/50">
        <AlertCircle className="w-5 h-5" />
      </div>
      <div className="flex flex-col">
        <span className="text-[13px] font-extrabold text-slate-800 tracking-tight">{title}</span>
        <span className="text-[12px] font-medium text-slate-500">{description}</span>
      </div>
    </div>
  ), { position: "top-right", duration: 3500 });
}

// ─── Types ────────────────────────────────────────────────────────────────────

type Role = "child" | "parent" | "admin";

interface LoginPageProps {
  onLogin: (role: Role, email: string, name?: string, id?: string) => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function LoginPage({ onLogin }: LoginPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [role, setRole] = useState<Role>("child");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Restore saved credentials and check for existing session
  useEffect(() => {
    const savedStr = localStorage.getItem("kinzo_saved_creds");
    if (savedStr) {
      try {
        const saved = JSON.parse(savedStr);
        if (saved.email) setEmail(saved.email);
        if (saved.password) setPassword(saved.password);
        if (saved.role) setRole(saved.role);
      } catch {
        // ignore parse error
      }
    } else {
      const savedEmail = localStorage.getItem("kinzo_last_email");
      if (savedEmail) setEmail(savedEmail);
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const r = (session.user.user_metadata?.role as Role) || "child";
        const n = session.user.user_metadata?.name || session.user.email?.split("@")[0] || "";
        onLogin(r, session.user.email || "", n, session.user.id);
      }
    });
  }, [onLogin]);

  // ── Forgot password ──────────────────────────────────────────────────────

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRe.test(trimmed)) {
      showWarningToast("Invalid email", "Please enter a correctly formatted email address.");
      return;
    }
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(trimmed, {
        redirectTo: window.location.origin,
      });
      if (error) {
        if (error.message.includes("rate limit") || error.message.includes("Error sending recovery email")) {
          showWarningToast("Reset unavailable", "We couldn't send the recovery email right now. Try again later.");
        } else {
          showErrorToast("Reset failed", error.message || "Failed to send reset email.");
        }
      } else {
        toast.success("Password reset email sent! Check your inbox.");
        setIsForgotPassword(false);
      }
    } catch {
      showErrorToast("Connection error", "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  // ── Login / Signup ───────────────────────────────────────────────────────

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!email || !password || (!isLogin && !name)) {
      showWarningToast("Missing fields", "Please fill in all fields to continue.");
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(trimmedEmail)) {
      showWarningToast("Invalid email", "Please enter a correctly formatted email address.");
      return;
    }

    setIsLoading(true);

    try {
      if (isLogin) {
        await doLogin(trimmedEmail);
      } else {
        await doSignup(trimmedEmail);
      }
    } catch {
      showErrorToast("Connection error", "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function doLogin(trimmedEmail: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });

    if (error) {
      const msg = error.message || "";
      if (msg.toLowerCase().includes("invalid login credentials") || msg.toLowerCase().includes("invalid_credentials")) {
        showErrorToast("Incorrect credentials", "The email or password is incorrect.");
      } else if (msg.toLowerCase().includes("not confirmed")) {
        showWarningToast(
          "Email not confirmed",
          "Please check your inbox and click the confirmation link before signing in."
        );
      } else {
        showErrorToast("Login failed", msg || "An unexpected error occurred.");
      }
      return;
    }

    if (data.session) {
      const userRole = (data.session.user.user_metadata?.role as Role) || role;
      const userName = data.session.user.user_metadata?.name || trimmedEmail.split("@")[0];
      localStorage.setItem(
        "kinzo_saved_creds",
        JSON.stringify({ email: trimmedEmail, password, role: userRole, name: userName })
      );
      toast.success(`Welcome back, ${userName}!`);
      onLogin(userRole, trimmedEmail, userName, data.session.user.id);
    }
  }

  async function doSignup(trimmedEmail: string) {
    const displayName = name.trim();
    let signupDone = false;
    let alreadyExists = false;

    // Step 1: Try the deployed edge function (admin API — auto-confirms email)
    try {
      const res = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email: trimmedEmail, password, name: displayName, role }),
        }
      );
      const payload = await res.json().catch(() => ({}));
      if (res.ok && !payload.error) {
        signupDone = true;
      } else {
        const errMsg: string = typeof payload.error === "string"
          ? payload.error
          : payload.error?.message || "";
        if (errMsg.toLowerCase().includes("already") || errMsg.toLowerCase().includes("registered")) {
          alreadyExists = true;
        } else {
          console.warn("Edge function signup issue, falling back:", errMsg);
        }
      }
    } catch {
      // Edge function not available - will use direct signUp fallback
      console.log("Using direct signup method");
    }

    if (alreadyExists) {
      showWarningToast("Account exists", "This email is already registered. Please log in.");
      setIsLogin(true);
      return;
    }

    // Step 2: Fallback — direct Supabase signUp
    if (!signupDone) {
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          data: { name: displayName, full_name: displayName, role },
        },
      });

      if (signUpError) {
        const msg = signUpError.message || "";
        if (
          msg.toLowerCase().includes("already registered") ||
          msg.toLowerCase().includes("user already exists")
        ) {
          showWarningToast("Account exists", "This email is already registered. Please log in.");
          setIsLogin(true);
        } else {
          showErrorToast("Signup failed", msg || "Failed to create account. Please try again.");
        }
        return;
      }

      // Attempt to upsert profile row (best-effort)
      if (signUpData?.user) {
        const dbRole = role === "child" ? "student" : role;
        supabase
          .from("profiles")
          .upsert(
            { id: signUpData.user.id, email: trimmedEmail, full_name: displayName, role: dbRole },
            { onConflict: "id", ignoreDuplicates: true }
          )
          .then(() => {});
      }

      if (signUpData?.user && !signUpData?.session) {
        toast.success(
          "Account created! Check your email to confirm your address, then sign in.",
          { duration: 6000 }
        );
        setIsLogin(true);
        return;
      }

      signupDone = true;
    }

    if (signupDone) {
      toast.success("Account created successfully! Please sign in.");
      setIsLogin(true);
    }
  }

  // ── Animation variants ───────────────────────────────────────────────────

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
                <span className="font-medium text-lg">Bank-grade security &amp; privacy</span>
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
              {isForgotPassword ? "Reset Password" : isLogin ? "Welcome back" : "Create account"}
            </h2>
            {!isForgotPassword && (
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

          <form onSubmit={isForgotPassword ? handleResetPassword : handleSubmit} className="space-y-6">

            {/* Role picker */}
            <AnimatePresence mode="popLayout">
              {!isForgotPassword && (
                <motion.div
                  key="role-picker"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3"
                >
                  <label className="text-sm font-bold text-slate-700 ml-1">I am a...</label>
                  <div className="grid grid-cols-3 gap-3">
                    {(["child", "parent", "admin"] as Role[]).map((r) => {
                      const active = role === r;
                      const styles: Record<Role, string> = {
                        child: active
                          ? "bg-gradient-to-br from-[#5EB8F5]/10 to-[#F0F9FF] border-[#5EB8F5] text-[#4CA1D9] shadow-sm"
                          : "bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:bg-slate-50",
                        parent: active
                          ? "bg-gradient-to-br from-[#A8E6CF]/20 to-[#F0FDF4] border-[#88CFA3] text-[#6EB88D] shadow-sm"
                          : "bg-white border-slate-100 text-slate-400 hover:border-slate-200 hover:bg-slate-50",
                        admin: active
                          ? "bg-gradient-to-br from-[#9b87f5]/20 to-[#f3f0ff] border-[#8b74f5] text-[#7a5cf2] shadow-sm"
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

            {/* Name field (signup only) */}
            <AnimatePresence mode="popLayout">
              {!isLogin && !isForgotPassword && (
                <motion.div
                  key="name-field"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 pt-2"
                >
                  <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-[#4CA1D9] transition-colors" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-[20px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#5EB8F5]/50 focus:ring-4 focus:ring-[#5EB8F5]/10 transition-all shadow-sm"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email */}
            <div className="space-y-2 pt-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-[#4CA1D9] transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-[20px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#5EB8F5]/50 focus:ring-4 focus:ring-[#5EB8F5]/10 transition-all shadow-sm"
                />
              </div>
            </div>

            {/* Password */}
            <AnimatePresence mode="popLayout">
              {!isForgotPassword && (
                <motion.div
                  key="password-field"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 pt-2"
                >
                  <div className="flex justify-between items-center ml-1">
                    <label className="text-sm font-bold text-slate-700">Password</label>
                    {isLogin && (
                      <button
                        type="button"
                        onClick={() => setIsForgotPassword(true)}
                        className="text-xs font-semibold text-[#4CA1D9] hover:text-[#6EB88D] transition-colors"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-[#4CA1D9] transition-colors" />
                    <input
                      type="password"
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
                {isLoading
                  ? isForgotPassword
                    ? "Sending..."
                    : isLogin
                    ? "Signing in..."
                    : "Creating account..."
                  : isForgotPassword
                  ? "Send Reset Link"
                  : isLogin
                  ? "Sign In"
                  : "Create Account"}
              </span>
              {!isLoading && (
                <motion.div animate={{ x: isHovered ? 6 : 0 }} transition={{ duration: 0.2 }}>
                  <ArrowRight className="w-6 h-6" />
                </motion.div>
              )}
            </motion.button>

            {/* Back to login (forgot password mode) */}
            {isForgotPassword && (
              <div className="flex justify-center mt-4">
                <button
                  type="button"
                  onClick={() => setIsForgotPassword(false)}
                  className="text-sm font-semibold text-slate-500 hover:text-[#4CA1D9] transition-colors"
                >
                  Back to Login
                </button>
              </div>
            )}

            {/* Social buttons */}
            {!isForgotPassword && (
              <>
                <div className="relative mt-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-xs font-bold">
                    <span className="px-4 bg-slate-50 text-slate-400 uppercase tracking-widest rounded-full">
                      Or continue with
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 py-3.5 px-4 bg-white hover:bg-slate-50 border-2 border-slate-100 rounded-[20px] text-slate-600 font-bold transition-all shadow-sm hover:border-slate-200"
                  >
                    <Chrome className="w-5 h-5 text-slate-700" />
                    <span>Google</span>
                  </button>
                  <button
                    type="button"
                    className="flex items-center justify-center gap-3 py-3.5 px-4 bg-white hover:bg-slate-50 border-2 border-slate-100 rounded-[20px] text-slate-600 font-bold transition-all shadow-sm hover:border-slate-200"
                  >
                    <Github className="w-5 h-5 text-slate-700" />
                    <span>GitHub</span>
                  </button>
                </div>
              </>
            )}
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
