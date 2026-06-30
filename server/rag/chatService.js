import { getChunks } from "./vectorStore.js";
import { getRelevantChunks } from "./similarity.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const askResumeAI = async (question) => {

    const chunks = getChunks();

    if (!chunks.length) {
        throw new Error("No resume data found");
    }

    const relevant = getRelevantChunks(chunks, question);

    const context = relevant.join("\n");

    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash"
    });

    const prompt = `
You are a resume AI assistant.

Context:
${context}

Question:
${question}

Give a clear, helpful answer.
`;

    const result = await model.generateContent(prompt);

    return result.response.text();
};