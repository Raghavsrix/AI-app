import React, { useState, useRef } from 'react';
import { X, FileText, Upload, Download, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils.ts';

interface UtilityPanelProps {
  type: 'pdf-to-word' | 'word-to-pdf' | null;
  onClose: () => void;
}

export default function UtilityPanel({ type, onClose }: UtilityPanelProps) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'converting' | 'completed' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!type) return null;

  const isPdfToWord = type === 'pdf-to-word';
  const title = isPdfToWord ? 'PDF to Word' : 'Word to PDF';
  const accept = isPdfToWord ? '.pdf' : '.doc,.docx';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setStatus('idle');
      setProgress(0);
    }
  };

  const handleConvert = async () => {
    if (!file) return;

    setStatus('uploading');
    
    // Simulate upload
    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await new Promise(r => setTimeout(r, 100));
    }

    setStatus('converting');
    setProgress(0);

    // Simulate conversion
    for (let i = 0; i <= 100; i += 5) {
      setProgress(i);
      await new Promise(r => setTimeout(r, 150));
    }

    setStatus('completed');
  };

  const handleDownload = () => {
    if (!file) return;
    const fileName = file.name.split('.')[0];
    const newExt = isPdfToWord ? 'docx' : 'pdf';
    
    // Create a mock blob for download
    const blob = new Blob(["Simulated converted content"], { type: isPdfToWord ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}.${newExt}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-lg bg-[#0A0A0A] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center",
              isPdfToWord ? "bg-red-500/10 text-red-400" : "bg-blue-500/10 text-blue-400"
            )}>
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">{title}</h3>
              <p className="text-xs text-white/40">Professional Document Conversion</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-white/20 hover:text-white hover:bg-white/5 rounded-lg transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div 
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 rounded-2xl p-12 flex flex-col items-center justify-center gap-4 hover:border-white/20 hover:bg-white/[0.02] transition-all cursor-pointer group"
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept={accept} 
                    className="hidden" 
                  />
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6 text-white/40" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-white">
                      {file ? file.name : `Click to upload or drag and drop`}
                    </p>
                    <p className="text-xs text-white/30 mt-1">
                      {isPdfToWord ? 'PDF files only' : 'Word documents only'} (Max 50MB)
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleConvert}
                  disabled={!file}
                  className="w-full bg-white text-black font-bold py-4 rounded-2xl hover:bg-white/90 transition-all active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center gap-2"
                >
                  <Zap className="w-5 h-5 fill-black" />
                  Convert Now
                </button>
              </motion.div>
            )}

            {(status === 'uploading' || status === 'converting') && (
              <motion.div 
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12 space-y-6"
              >
                <div className="relative">
                  <Loader2 className="w-16 h-16 text-white/10 animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">{progress}%</span>
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h4 className="text-lg font-bold text-white">
                    {status === 'uploading' ? 'Uploading Document...' : 'Converting to Format...'}
                  </h4>
                  <p className="text-xs text-white/40">This may take a few moments depending on file size.</p>
                </div>
                <div className="w-full max-w-xs h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className={cn(
                      "h-full transition-all duration-300",
                      isPdfToWord ? "bg-red-500" : "bg-blue-500"
                    )}
                  />
                </div>
              </motion.div>
            )}

            {status === 'completed' && (
              <motion.div 
                key="completed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 space-y-6"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                </div>
                <div className="text-center space-y-2">
                  <h4 className="text-lg font-bold text-white">Conversion Successful!</h4>
                  <p className="text-xs text-white/40">Your document is ready for download.</p>
                </div>
                
                <div className="w-full space-y-3">
                  <button
                    onClick={handleDownload}
                    className="w-full bg-emerald-500 text-white font-bold py-4 rounded-2xl hover:bg-emerald-600 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Download Converted File
                  </button>
                  <button
                    onClick={() => {
                      setFile(null);
                      setStatus('idle');
                    }}
                    className="w-full bg-white/5 text-white/60 font-medium py-4 rounded-2xl hover:bg-white/10 transition-all"
                  >
                    Convert Another File
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-4 bg-white/[0.02] border-t border-white/5 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-white/20" />
            <span className="text-[10px] text-white/20 uppercase tracking-widest font-bold">Secure SSL</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-white/20" />
            <span className="text-[10px] text-white/20 uppercase tracking-widest font-bold">Auto-Delete (24h)</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function Zap(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 14.71 12 3l1.5 8.5H20l-8 11.71-1.5-8.5H4z" />
    </svg>
  )
}
