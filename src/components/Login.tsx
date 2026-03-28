import React, { useState } from 'react';
import { LogIn, ShieldCheck, Zap, User, Chrome } from 'lucide-react';
import { motion } from 'motion/react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase.ts';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || 'Failed to sign in with Google');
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
            Unified AI Operating System
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full bg-white hover:bg-white/90 text-black font-bold py-4 rounded-xl transition-all active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center gap-3"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <Chrome className="w-5 h-5" />
                Continue with Google
              </>
            )}
          </button>

          {error && (
            <p className="text-red-400 text-xs text-center mt-2 bg-red-400/10 p-2 rounded-lg border border-red-400/20">
              {error}
            </p>
          )}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3">
           <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-white/40" />
              <span className="text-[10px] text-white/40 uppercase tracking-wider font-medium">Secure Auth</span>
           </div>
           <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center gap-1">
              <User className="w-4 h-4 text-white/40" />
              <span className="text-[10px] text-white/40 uppercase tracking-wider font-medium">Persistent</span>
           </div>
        </div>

        <p className="mt-8 text-center text-[11px] text-white/30">
          By continuing, you agree to SAI-X's Terms of Service.
        </p>
      </motion.div>
    </div>
  );
}
