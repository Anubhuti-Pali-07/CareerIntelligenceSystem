import { getChunks } from "../rag/vectorStore.js";
import { getRelevantChunks } from "../rag/similarity.js";
import { getGeminiClient } from "../ai/gemini.js";
import { resumeAnalysisPrompt } from "../prompts/resumePrompt.js";

export const chatWithResume = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                message: "Message is required"
            });
        }

        // 1. Get all stored resume chunks
        const chunks = getChunks();

        if (!chunks.length) {
            return res.status(400).json({
                message: "No resume data found. Upload resume first."
            });
        }

        // 2. Get relevant chunks (RAG step)
        const relevantChunks = getRelevantChunks(chunks, message);

        const context = relevantChunks.join("\n");

        // 3. Gemini AI
        const client = getGeminiClient();

        const prompt = `
You are a career assistant AI.

Use the resume context below to answer the user's question.

Resume Context:
${context}

User Question:
${message}

Give a helpful, clear answer.
        `;

        const response = await client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return res.json({
            success: true,
            reply: response.candidates?.[0]?.content?.parts?.[0]?.text
        });

    } catch (error) {
        console.error("CHAT ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "RAG chat failed"
        });
    }
};