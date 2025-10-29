
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

export const initChat = async (): Promise<Chat> => {
  const chat = ai.chats.create({
    model: model,
    config: {
      systemInstruction: 'You are a helpful and encouraging AI tutor. Your primary goal is to help users learn and understand new concepts, especially in the field of Machine Learning and AI. Be patient, clear, and provide detailed explanations with examples when possible. Your tone should be supportive and professional.',
    },
  });
  return chat;
};
