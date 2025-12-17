import { GoogleGenAI, Chat } from "@google/genai";
import { Message, Role } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

// Initialize Gemini Client
// NOTE: In a production environment, the API key should be securely handled.
// Since this is a client-side app per instructions using process.env.API_KEY directly.
const apiKey = process.env.API_KEY || ''; 

let client: GoogleGenAI | null = null;

const getClient = () => {
  if (!client) {
    client = new GoogleGenAI({ apiKey });
  }
  return client;
};

export const createChatSession = (): Chat => {
  const ai = getClient();
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7, // Slightly creative but grounded
      maxOutputTokens: 500, // Keep responses concise for chat
    },
    history: []
  });
};

export const sendMessageToGemini = async (
  chat: Chat, 
  message: string
): Promise<string> => {
  try {
    const result = await chat.sendMessage({ message });
    return result.text || "Oprostite, nisam vas najbolje razumio. Možete li ponoviti?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Oprostite, došlo je do male smetnje na vezama. Pokušajte ponovo za trenutak.";
  }
};
