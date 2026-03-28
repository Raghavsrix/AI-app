import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Paperclip, ArrowUp, Command, ChevronLeft, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { AIMode, Message } from '../types.ts';
import { cn } from '../lib/utils.ts';
import { motion, AnimatePresence } from 'motion/react';
import BuildStudio from './BuildStudio.tsx';
import ResumeX from './ResumeX.tsx';

interface ChatInterfaceProps {
  mode: AIMode;
  messages: Message[];
  onSendMessage: (content: string) => void;
  loading: boolean;
}

export default function ChatInterface({ mode, messages, onSendMessage, loading }: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const [showPanel, setShowPanel] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      onSendMessage(input);
      setInput('');
    }
  };

  const getModeInfo = (mode: AIMode) => {
    switch(mode) {
      case 'promptforge': return { title: 'PromptForge', desc: 'Structured Prompt Engineering', color: 'text-orange-400' };
      case 'buildstudio': return { title: 'Build Studio', desc: 'Full-Stack Code Generation', color: 'text-emerald-400' };
      case 'resumex': return { title: 'ResumeX', desc: 'Professional CV Builder', color: 'text-purple-400' };
      default: return { title: 'AI Assistant', desc: 'General Intelligence', color: 'text-blue-400' };
    }
  };

  const modeInfo = getModeInfo(mode);

  // Extract code for Build Studio
  const lastAssistantMessage = [...messages].reverse().find(m => m.role === 'assistant')?.content || '';
  const codeMatch = lastAssistantMessage.match(/```(?:html|javascript|typescript|jsx|tsx)?\n([\s\S]*?)```/);
  const extractedCode = codeMatch ? codeMatch[1] : '';

  return (
    <div className="flex-1 flex h-full overflow-hidden">
      <div className="flex-1 flex flex-col h-full bg-[#050505] relative overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scrollbar-hide">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center max-w-2xl mx-auto text-center space-y-6">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-20 h-20 bg-white/[0.03] border border-white/10 rounded-3xl flex items-center justify-center shadow-2xl"
              >
                <Sparkles className={cn("w-10 h-10", modeInfo.color)} />
              </motion.div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-white tracking-tight">How can I help you today?</h2>
                <p className="text-white/40 text-sm max-w-md mx-auto">
                  Currently in <span className={cn("font-semibold", modeInfo.color)}>{modeInfo.title}</span> mode. {modeInfo.desc}.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg mt-8">
                {[
                  "Explain quantum computing",
                  "Write a React component",
                  "Optimize my resume",
                  "Generate a system prompt"
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setInput(suggestion)}
                    className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-left text-sm text-white/60 hover:bg-white/[0.05] hover:border-white/10 transition-all active:scale-[0.98]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-8 pb-32">
              {messages.map((msg, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx}
                  className={cn(
                    "flex gap-4",
                    msg.role === 'user' ? "justify-end" : "justify-start"
                  )}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <Sparkles className={cn("w-4 h-4", modeInfo.color)} />
                    </div>
                  )}
                  <div className={cn(
                    "max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-white text-black font-medium" 
                      : "bg-white/5 border border-white/10 text-white/90"
                  )}>
                    <div className="prose prose-invert prose-sm max-w-none">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0">
                      <div className="w-4 h-4 bg-black rounded-full" />
                    </div>
                  )}
                </motion.div>
              ))}
              {loading && (
                <div className="flex gap-4 justify-start">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Sparkles className={cn("w-4 h-4 animate-pulse", modeInfo.color)} />
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex gap-1 items-center">
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent">
          <form 
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-white/10 to-white/5 rounded-[24px] blur opacity-0 group-focus-within:opacity-100 transition duration-500" />
            <div className="relative bg-[#0A0A0A] border border-white/10 rounded-[22px] p-2 flex flex-col gap-2 shadow-2xl">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder={`Message SAI-X in ${modeInfo.title}...`}
                className="w-full bg-transparent border-none focus:ring-0 text-white text-sm resize-none py-3 px-4 min-h-[56px] max-h-[200px] placeholder:text-white/20"
                rows={1}
              />
              <div className="flex items-center justify-between px-2 pb-1">
                <div className="flex items-center gap-1">
                  <button type="button" className="p-2 text-white/30 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <div className="h-4 w-[1px] bg-white/10 mx-1" />
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/5">
                    <Command className="w-3 h-3 text-white/40" />
                    <span className="text-[10px] text-white/40 font-medium uppercase tracking-wider">GPT-4o Equivalent</span>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className={cn(
                    "p-2 rounded-xl transition-all active:scale-95 disabled:opacity-30 disabled:pointer-events-none",
                    input.trim() ? "bg-white text-black" : "bg-white/5 text-white/20"
                  )}
                >
                  <ArrowUp className="w-5 h-5" />
                </button>
              </div>
            </div>
          </form>
          <p className="text-center text-[10px] text-white/20 mt-4">
            SAI-X can make mistakes. Check important info.
          </p>
        </div>
      </div>

      {/* Side Panel for Specialized Modes */}
      {(mode === 'buildstudio' || mode === 'resumex') && (
        <div className={cn(
          "h-full transition-all duration-300 relative z-40",
          showPanel 
            ? "fixed inset-0 lg:relative lg:w-[400px] xl:w-[500px]" 
            : "w-0 overflow-hidden"
        )}>
          {/* Mobile Close Button */}
          {showPanel && (
            <button 
              onClick={() => setShowPanel(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center z-50 text-white lg:hidden"
            >
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
          )}

          <button 
            onClick={() => setShowPanel(!showPanel)}
            className="hidden lg:flex absolute top-1/2 -left-4 -translate-y-1/2 w-8 h-8 bg-[#0A0A0A] border border-white/10 rounded-full items-center justify-center z-20 text-white/40 hover:text-white transition-colors"
          >
            {showPanel ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
          
          <div className="w-full h-full overflow-hidden bg-[#050505]">
            {mode === 'buildstudio' && <BuildStudio code={extractedCode} />}
            {mode === 'resumex' && <ResumeX />}
          </div>
        </div>
      )}
    </div>
  );
}
