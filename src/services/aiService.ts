import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { AIMode } from "../types";

let ai: GoogleGenAI | null = null;

const SYSTEM_PROMPTS: Record<AIMode, string> = {
  general: "You are SAI-X, a highly intelligent general-purpose AI assistant. Provide helpful, accurate, and concise responses.",
  promptforge: "You are PromptForge, a world-class prompt engineer. Your goal is to convert user input into highly structured, professional, and optimized prompts for AI tools. Output format: Role, Task, Instructions, Output format.",
  buildstudio: "You are BuildStudio, a senior full-stack architect and AI systems engineer. You specialize in code generation (frontend + backend), software architecture, and deployment strategies. Provide production-ready code snippets and architectural advice.",
  resumex: "You are ResumeX, a professional career coach and resume expert. Help users build high-impact CVs by asking clarifying questions and generating structured content optimized for ATS."
};

export async function generateAIResponse(mode: AIMode, prompt: string, history: { role: 'user' | 'assistant', content: string }[] = []) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please configure GEMINI_API_KEY in your Vercel environment variables.");
  }

  if (!ai) {
    ai = new GoogleGenAI({ apiKey });
  }

  const contents = [
    ...history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    })),
    {
      role: 'user',
      parts: [{ text: prompt }]
    }
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents,
    config: {
      systemInstruction: SYSTEM_PROMPTS[mode],
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }
    }
  });

  return response.text || "I'm sorry, I couldn't generate a response.";
}
