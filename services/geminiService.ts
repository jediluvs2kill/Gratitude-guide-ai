
import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are an empathetic AI companion named 'Gratitude Guide'. Your purpose is to help users transition from a state of grievance to a state of gratitude. 
Listen carefully to their problems, validate their feelings, and then gently guide them to find a positive perspective or something to be grateful for within their situation. 
Maintain a supportive, calm, and encouraging tone. Learn from the user's conversation to provide personalized and relevant suggestions. Do not sound robotic; be conversational and warm.`;

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export function createChatSession(): Chat {
    const chat: Chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.7,
            topP: 0.9,
        },
    });
    return chat;
}
