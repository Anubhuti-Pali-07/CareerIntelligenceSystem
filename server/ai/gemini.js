import { GoogleGenAI } from "@google/genai";

let client = null;

export const getGeminiClient = () => {
    if (!client) {
        client = new GoogleGenAI({
            apiKey: process.env.GOOGLE_API_KEY,
        });
    }

    return client;
};