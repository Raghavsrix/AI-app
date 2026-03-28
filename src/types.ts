export type AIMode = 'general' | 'promptforge' | 'buildstudio' | 'resumex';

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  mode: AIMode;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  createdAt: string;
}
