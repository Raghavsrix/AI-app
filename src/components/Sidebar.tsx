import React from 'react';
import { auth } from '../firebase.ts';
import { 
  Plus, 
  MessageSquare, 
  Layout, 
  Zap, 
  FileText, 
  Code, 
  Settings, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import { AIMode } from '../types.ts';
import { cn } from '../lib/utils.ts';

interface SidebarProps {
  user: { uid: string; email: string; displayName: string; photoURL: string } | null;
  onLogout: () => void;
  currentMode: AIMode;
  onModeChange: (mode: AIMode) => void;
  onNewChat: () => void;
  chats: any[];
  currentChatId: string | null;
  onSelectChat: (id: string) => void;
  onUtilityClick: (type: 'pdf-to-word' | 'word-to-pdf') => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ 
  user,
  onLogout,
  currentMode, 
  onModeChange, 
  onNewChat, 
  chats, 
  currentChatId, 
  onSelectChat,
  onUtilityClick,
  isOpen,
  onClose
}: SidebarProps) {
  const modes = [
    { id: 'general', label: 'AI Assistant', icon: MessageSquare, color: 'text-blue-400' },
    { id: 'promptforge', label: 'PromptForge', icon: Zap, color: 'text-orange-400' },
    { id: 'buildstudio', label: 'Build Studio', icon: Code, color: 'text-emerald-400' },
    { id: 'resumex', label: 'ResumeX', icon: FileText, color: 'text-purple-400' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" 
          onClick={onClose}
        />
      )}

      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-[#0A0A0A] border-r border-white/5 flex flex-col font-sans transition-transform duration-300 lg:relative lg:translate-x-0 lg:w-64",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-4 flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-8 px-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-black fill-black" />
              </div>
              <span className="font-bold text-white tracking-tight text-lg">SAI-X</span>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-white/40 hover:text-white lg:hidden"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
          </div>

        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-between gap-2 bg-white/5 hover:bg-white/10 text-white text-sm font-medium py-2.5 px-4 rounded-xl border border-white/5 transition-all active:scale-[0.98] mb-6"
        >
          <div className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Session
          </div>
          <kbd className="text-[10px] text-white/30 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">⌘N</kbd>
        </button>

        <div className="space-y-1 mb-8">
          <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest px-2 mb-2">Capabilities</p>
          {modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id as AIMode)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all group",
                currentMode === mode.id 
                  ? "bg-white/10 text-white" 
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              <mode.icon className={cn("w-4 h-4", currentMode === mode.id ? mode.color : "text-white/30 group-hover:text-white/50")} />
              {mode.label}
            </button>
          ))}
        </div>

        <div className="space-y-1 mb-8">
          <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest px-2 mb-2">Utilities</p>
          <button 
            onClick={() => onUtilityClick('pdf-to-word')}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all group"
          >
            <FileText className="w-4 h-4 text-white/30 group-hover:text-white/50" />
            PDF to Word
          </button>
          <button 
            onClick={() => onUtilityClick('word-to-pdf')}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all group"
          >
            <FileText className="w-4 h-4 text-white/30 group-hover:text-white/50" />
            Word to PDF
          </button>
        </div>

        <div className="space-y-1 overflow-y-auto max-h-[30vh]">
          <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest px-2 mb-2">Recent History</p>
          {chats.length === 0 ? (
            <p className="text-[11px] text-white/20 px-3 italic">No recent sessions</p>
          ) : (
            chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => onSelectChat(chat.id)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all group",
                  currentChatId === chat.id 
                    ? "bg-white/5 text-white" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                )}
              >
                <span className="truncate max-w-[140px]">{chat.title || 'Untitled Session'}</span>
                <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))
          )}
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-2 py-3">
          <img 
            src={user?.photoURL || `https://ui-avatars.com/api/?name=${user?.displayName || 'User'}`} 
            alt="Profile" 
            className="w-8 h-8 rounded-full border border-white/10"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.displayName}</p>
            <p className="text-[10px] text-white/40 truncate">{user?.email}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mt-2">
          <button className="flex items-center justify-center p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 transition-colors">
            <Settings className="w-4 h-4" />
          </button>
          <button 
            onClick={onLogout}
            className="flex items-center justify-center p-2 rounded-lg bg-white/5 hover:bg-red-500/10 text-white/60 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
