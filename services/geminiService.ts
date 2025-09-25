
import { GoogleGenAI, Chat } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

let chat: Chat | null = null;

const startChat = (): void => {
    chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: 'You are a helpful assistant, designed to be a clone of ChatGPT. Your responses should be informative, well-structured, and neutral in tone.',
        },
    });
};

const sendMessageStream = async (message: string) => {
    if (!chat) {
        startChat();
    }
    // The type assertion is safe here because startChat() ensures chat is initialized.
    return chat!.sendMessageStream({ message });
};

export const geminiService = {
    startChat,
    sendMessageStream,
};
