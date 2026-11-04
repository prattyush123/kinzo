import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link, Users, Copy, CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { projectId, publicAnonKey } from "../utils/supabase/info";

interface AccountLinkingPageProps {
  userId: string;
  userRole: "child" | "parent";
  userName: string | null;
  userEmail: string | null;
  onLinked: () => void;
  onSkip?: () => void;
}

export function AccountLinkingPage({ userId, userRole, userName, userEmail, onLinked, onSkip }: AccountLinkingPageProps) {
  const [loading, setLoading] = useState(true);
  const [inviteCode, setInviteCode] = useState<string>("");
  const [parentInputCode, setParentInputCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [isLinking, setIsLinking] = useState(false);

  const kvApi = async (action: 'get' | 'set' | 'del', key: string, value?: any) => {
    try {
      const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ action, key, value }),
      });
      if (res.ok) {
        return res.json();
      }
      return { value: null };
    } catch (e) {
      console.log("KV service unavailable");
      return { value: null };
    }
  };

  useEffect(() => {
    const checkConnection = async () => {
      setLoading(true);
      try {
        if (userRole === "child") {
          // Check if already linked
          const connRes = await kvApi("get", `connection_child:${userId}`);
          if (connRes.value) {
            onLinked();
            return;
          }

          // Generate or fetch existing code
          const codeRes = await kvApi("get", `child_code_reverse:${userId}`);
          let code = codeRes.value;
          
          if (!code) {
            code = Math.random().toString(36).substring(2, 8).toUpperCase();
            await kvApi("set", `child_code:${code}`, userId);
            await kvApi("set", `child_code_reverse:${userId}`, code);
            
            // Save profile for parent to see
            await kvApi("set", `child_profile:${userId}`, {
              name: userName || "Child",
              email: userEmail || "",
              grade: "5th Grade", // Default
            });
          }
          setInviteCode(code);
        } else {
          // Parent: check if already linked to any child
          const parentRes = await kvApi("get", `connection_parent:${userId}`);
          if (parentRes.value && Array.isArray(parentRes.value) && parentRes.value.length > 0) {
            onLinked();
            return;
          }
        }
      } catch (err) {
        console.log("Account linking service unavailable");
      } finally {
        setLoading(false);
      }
    };

    checkConnection();
  }, [userId, userRole, onLinked, userName, userEmail]);

  // Polling for child to see if parent linked
  useEffect(() => {
    if (userRole !== "child" || loading || !inviteCode) return;

    const interval = setInterval(async () => {
      const connRes = await kvApi("get", `connection_child:${userId}`);
      if (connRes.value) {
        toast.success("Successfully linked with Parent!");
        clearInterval(interval);
        onLinked();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [userRole, loading, inviteCode, userId, onLinked]);

  const copyToClipboard = () => {
    if (!inviteCode) return;
    try {
      // Try modern Clipboard API first
      navigator.clipboard.writeText(inviteCode).then(() => {
        setCopied(true);
        toast.success("Invite code copied to clipboard");
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {
        // Fallback method
        fallbackCopy(inviteCode);
      });
    } catch (err) {
      // Fallback for browsers that don't support Clipboard API
      fallbackCopy(inviteCode);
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
      setCopied(true);
      toast.success("Invite code copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy code");
    }
    document.body.removeChild(textArea);
  };

  const handleLinkChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentInputCode || parentInputCode.length < 6) {
      toast.error("Please enter a valid 6-character code.");
      return;
    }

    setIsLinking(true);
    try {
      const code = parentInputCode.trim().toUpperCase();
      const childRes = await kvApi("get", `child_code:${code}`);
      const childId = childRes.value;

      if (!childId) {
        toast.error("Invalid invite code. Please check and try again.");
        setIsLinking(false);
        return;
      }

      // Found child, link them
      await kvApi("set", `connection_child:${childId}`, userId);
      
      const parentRes = await kvApi("get", `connection_parent:${userId}`);
      const children = parentRes.value || [];
      if (!children.includes(childId)) {
        children.push(childId);
        await kvApi("set", `connection_parent:${userId}`, children);
      }

      toast.success("Successfully linked to child account!");
      onLinked();
    } catch (err) {
      console.log("Account linking failed");
      toast.error("Failed to link accounts. Please try again.");
      setIsLinking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 text-[#4CA1D9] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-slate-50 p-6">
      {/* Background Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-[#5EB8F5]/30 to-transparent blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-tl from-[#A8E6CF]/40 to-transparent blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-white rounded-[32px] p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative z-10"
      >
        <div className="flex justify-center mb-6">
          <div className={`p-4 rounded-2xl ${userRole === 'child' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'}`}>
            {userRole === 'child' ? <Users size={32} /> : <Link size={32} />}
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">
          {userRole === 'child' ? 'Link with Parent' : 'Add a Child'}
        </h2>
        
        <p className="text-center text-slate-500 mb-8">
          {userRole === 'child' 
            ? 'Share this code with your parent so they can connect to your account and track your progress.'
            : 'Enter the 6-character code from your child\'s app to link their account to yours.'}
        </p>

        {userRole === 'child' ? (
          <div className="space-y-6">
            <div className="bg-slate-100/80 border border-slate-200 rounded-2xl p-6 flex flex-col items-center">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Your Invite Code</span>
              <div className="flex items-center gap-4">
                <span className="text-4xl font-extrabold tracking-widest text-slate-800 font-mono">
                  {inviteCode}
                </span>
                <button 
                  onClick={copyToClipboard}
                  className="p-2 bg-white rounded-lg shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  {copied ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-slate-400" />}
                </button>
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className="flex items-center gap-2 text-sm text-slate-500 bg-white/50 py-2 px-4 rounded-full border border-white shadow-sm">
                <Loader2 className="w-4 h-4 animate-spin text-[#4CA1D9]" />
                Waiting for parent to connect...
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleLinkChild} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Invite Code</label>
              <input
                type="text"
                value={parentInputCode}
                onChange={(e) => setParentInputCode(e.target.value.toUpperCase())}
                placeholder="e.g. A1B2C3"
                maxLength={6}
                className="w-full px-4 py-4 text-center text-2xl font-bold tracking-widest font-mono bg-white border-2 border-slate-100 rounded-[20px] text-slate-800 placeholder-slate-300 focus:outline-none focus:border-[#88CFA3]/50 focus:ring-4 focus:ring-[#88CFA3]/10 transition-all uppercase"
              />
            </div>

            <button
              type="submit"
              disabled={isLinking || parentInputCode.length < 6}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#A8E6CF] to-[#6EB88D] text-white font-extrabold text-lg py-4 rounded-[20px] shadow-[0_8px_20px_rgba(168,230,207,0.35)] hover:shadow-[0_12px_25px_rgba(110,184,141,0.35)] transition-all disabled:opacity-70 disabled:cursor-not-allowed border border-white/40"
            >
              {isLinking ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Linking...
                </>
              ) : (
                <>
                  Link Account
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        )}

        {onSkip && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={onSkip}
              className="text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors"
            >
              Skip for now
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}