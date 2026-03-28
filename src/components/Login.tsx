import React, { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase.ts';
import { LogIn, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      setError(err.message);
      console.error("Login Error:", err);
    } finally {
      setLoading(false);
    }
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
            The Unified AI Operating System for Professionals
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full bg-white hover:bg-white/90 text-black font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
                Continue with Google
              </>
            )}
          </button>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#050505] px-2 text-white/30">Enterprise Secure</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-white/40" />
                <span className="text-[10px] text-white/40 uppercase tracking-wider font-medium">Encrypted</span>
             </div>
             <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center gap-1">
                <LogIn className="w-4 h-4 text-white/40" />
                <span className="text-[10px] text-white/40 uppercase tracking-wider font-medium">SSO Ready</span>
             </div>
          </div>
        </div>

        {error && (
          <p className="mt-4 text-red-400 text-xs text-center bg-red-400/10 p-2 rounded-lg border border-red-400/20">
            {error}
          </p>
        )}

        <p className="mt-8 text-center text-[11px] text-white/30">
          By continuing, you agree to SAI-X's Terms of Service and Privacy Policy.
        </p>
      </motion.div>
    </div>
  );
}
