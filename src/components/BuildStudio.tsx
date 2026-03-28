import React, { useState } from 'react';
import { Play, Github, Layout, FileCode, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils.ts';

interface BuildStudioProps {
  code: string;
}

export default function BuildStudio({ code }: BuildStudioProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [deploying, setDeploying] = useState(false);

  const handleDeploy = async () => {
    setDeploying(true);
    // Trigger GitHub OAuth if not connected
    const response = await fetch('/api/auth/github/url');
    const { url } = await response.json();
    window.open(url, 'github_auth', 'width=600,height=700');
    setDeploying(false);
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#0A0A0A] border-l border-white/10">
      <div className="flex items-center justify-between p-3 border-b border-white/5 bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveTab('preview')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
              activeTab === 'preview' ? "bg-white/10 text-white" : "text-white/40 hover:text-white/60"
            )}
          >
            <Layout className="w-3.5 h-3.5 inline-block mr-1.5" />
            Live Preview
          </button>
          <button 
            onClick={() => setActiveTab('code')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
              activeTab === 'code' ? "bg-white/10 text-white" : "text-white/40 hover:text-white/60"
            )}
          >
            <FileCode className="w-3.5 h-3.5 inline-block mr-1.5" />
            Source
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 text-white/40 hover:text-white transition-colors">
            <Play className="w-4 h-4 fill-emerald-500/20 text-emerald-500" />
          </button>
          <button 
            onClick={handleDeploy}
            disabled={deploying}
            className="flex items-center gap-2 bg-white text-black text-xs font-bold py-1.5 px-3 rounded-lg hover:bg-white/90 transition-all active:scale-95"
          >
            <Github className="w-3.5 h-3.5" />
            {deploying ? 'Deploying...' : 'Deploy to GitHub'}
          </button>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        {activeTab === 'preview' ? (
          <div className="w-full h-full bg-white flex flex-col">
            <div className="bg-gray-100 p-2 flex items-center gap-2 border-b border-gray-200">
               <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
               </div>
               <div className="bg-white px-3 py-0.5 rounded border border-gray-300 text-[10px] text-gray-500 flex-1 flex items-center justify-between">
                  localhost:3000
                  <ExternalLink className="w-2.5 h-2.5" />
               </div>
            </div>
            <iframe 
              srcDoc={code || '<div style="padding: 20px; font-family: sans-serif;"><h1>SAI-X Build Studio</h1><p>Generate code to see a preview here.</p></div>'} 
              className="w-full h-full border-none"
              title="Build Studio Preview"
            />
          </div>
        ) : (
          <pre className="p-6 text-xs font-mono text-white/70 overflow-auto h-full leading-relaxed">
            <code>{code || '// No code generated yet'}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
