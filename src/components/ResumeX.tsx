import React from 'react';
import { Download, Edit3, FileText, Share2, CheckCircle2 } from 'lucide-react';

export default function ResumeX() {
  return (
    <div className="w-full h-full bg-[#0A0A0A] border-l border-white/10 p-6 flex flex-col gap-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
          <FileText className="w-4 h-4 text-purple-400" />
          Resume Intelligence
        </h3>
        <div className="flex items-center gap-2">
           <button className="p-2 text-white/40 hover:text-white transition-colors">
              <Share2 className="w-4 h-4" />
           </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-3">
          <p className="text-xs font-medium text-white/60 uppercase tracking-widest">ATS Optimization Score</p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-white">92</span>
            <span className="text-emerald-400 text-xs font-bold mb-1.5">+12% increase</span>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
             <div className="w-[92%] h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white text-black hover:bg-white/90 transition-all active:scale-[0.98]">
            <div className="flex items-center gap-3">
              <Download className="w-5 h-5" />
              <div className="text-left">
                <p className="text-sm font-bold">Download CV</p>
                <p className="text-[10px] opacity-60">Professional PDF Format</p>
              </div>
            </div>
            <CheckCircle2 className="w-4 h-4 opacity-40" />
          </button>

          <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all active:scale-[0.98]">
            <div className="flex items-center gap-3">
              <Edit3 className="w-5 h-5 text-purple-400" />
              <div className="text-left">
                <p className="text-sm font-bold">Edit Content</p>
                <p className="text-[10px] text-white/40">Manual adjustments</p>
              </div>
            </div>
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
          <p className="text-xs font-bold text-white mb-3">Suggested Improvements</p>
          <ul className="space-y-2">
            {[
              "Quantify your impact in the 'Lead Engineer' role",
              "Add 'System Design' to your core skills",
              "Use stronger action verbs in the summary"
            ].map((tip, i) => (
              <li key={i} className="flex gap-2 text-[11px] text-white/50 leading-relaxed">
                <div className="w-1 h-1 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
