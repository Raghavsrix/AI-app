import React, { useState } from 'react';
import { LogIn, ShieldCheck, Zap, User, Mail, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLogin: (email: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [isHuman, setIsHuman] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !isHuman) return;
    
    setLoading(true);
    // Simulate a quick verification
    setTimeout(() => {
      onLogin(email);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 font-sans">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-white flex items-center justify-center rounded-2xl mb-4 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            <Zap className="w-10 h-10 text-black fill-black" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">SAI-X</h1>
          <p className="text-white/50 text-center text-sm">
            Unified AI Operating System
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 ml-1">Email or Contact</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
              <input 
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder:text-white/10 focus:outline-none focus:border-white/20 transition-all"
              />
            </div>
          </div>

          <div 
            onClick={() => setIsHuman(!isHuman)}
            className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/[0.08] transition-all group"
          >
            <div className={cn(
              "w-5 h-5 rounded border flex items-center justify-center transition-all",
              isHuman ? "bg-emerald-500 border-emerald-500" : "border-white/20 group-hover:border-white/40"
            )}>
              {isHuman && <CheckCircle2 className="w-4 h-4 text-white" />}
            </div>
            <span className="text-sm text-white/60 select-none">I am a human user</span>
          </div>

          <button
            type="submit"
            disabled={loading || !email || !isHuman}
            className="w-full bg-white hover:bg-white/90 text-black font-bold py-4 rounded-xl transition-all active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                Access SAI-X
                <LogIn className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 grid grid-cols-2 gap-3">
           <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-white/40" />
              <span className="text-[10px] text-white/40 uppercase tracking-wider font-medium">Verified</span>
           </div>
           <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center gap-1">
              <User className="w-4 h-4 text-white/40" />
              <span className="text-[10px] text-white/40 uppercase tracking-wider font-medium">Guest Access</span>
           </div>
        </div>

        <p className="mt-8 text-center text-[11px] text-white/30">
          By entering, you agree to SAI-X's Terms of Service.
        </p>
      </motion.div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
