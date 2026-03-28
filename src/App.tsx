import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase.ts';
import Login from './components/Login.tsx';
import Sidebar from './components/Sidebar.tsx';
import ChatInterface from './components/ChatInterface.tsx';
import UtilityPanel from './components/UtilityPanel.tsx';
import { AIMode, ChatSession, Message } from './types.ts';
import { collection, query, where, orderBy, onSnapshot, addDoc, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { db } from './firebase.ts';
import { generateAIResponse } from './services/aiService.ts';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentMode, setCurrentMode] = useState<AIMode>('general');
  const [chats, setChats] = useState<ChatSession[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [utilityType, setUtilityType] = useState<'pdf-to-word' | 'word-to-pdf' | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'chats'),
      where('userId', '==', user.uid),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const chatList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ChatSession[];
      setChats(chatList);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!currentChatId) {
      setMessages([]);
      return;
    }

    const q = query(
      collection(db, 'chats', currentChatId, 'messages'),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Message[];
      setMessages(msgList);
    });

    return () => unsubscribe();
  }, [currentChatId]);

  const handleNewChat = async () => {
    if (!user) return;
    
    const newChat = {
      userId: user.uid,
      title: 'New Session',
      mode: currentMode,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const docRef = await addDoc(collection(db, 'chats'), newChat);
    setCurrentChatId(docRef.id);
  };

  const handleSendMessage = async (content: string) => {
    if (!user) return;

    let chatId = currentChatId;
    if (!chatId) {
      const newChat = {
        userId: user.uid,
        title: content.slice(0, 30) + '...',
        mode: currentMode,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      const docRef = await addDoc(collection(db, 'chats'), newChat);
      chatId = docRef.id;
      setCurrentChatId(chatId);
    }

    // Add user message
    await addDoc(collection(db, 'chats', chatId, 'messages'), {
      chatId,
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    });

    // Update chat title if it's the first message
    if (messages.length === 0) {
      await updateDoc(doc(db, 'chats', chatId), {
        title: content.slice(0, 40) + (content.length > 40 ? '...' : '')
      });
    }

    setAiLoading(true);
    try {
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const aiResponse = await generateAIResponse(currentMode, content, history);

      await addDoc(collection(db, 'chats', chatId, 'messages'), {
        chatId,
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString()
      });

      await updateDoc(doc(db, 'chats', chatId), {
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden">
      <Sidebar 
        currentMode={currentMode}
        onModeChange={(mode) => {
          setCurrentMode(mode);
          setCurrentChatId(null);
        }}
        onNewChat={handleNewChat}
        chats={chats}
        currentChatId={currentChatId}
        onSelectChat={(id) => setCurrentChatId(id)}
        onUtilityClick={(type) => setUtilityType(type)}
      />
      <main className="flex-1 flex flex-col relative">
        <ChatInterface 
          mode={currentMode}
          messages={messages}
          onSendMessage={handleSendMessage}
          loading={aiLoading}
        />
      </main>
      <UtilityPanel 
        type={utilityType} 
        onClose={() => setUtilityType(null)} 
      />
    </div>
  );
}
