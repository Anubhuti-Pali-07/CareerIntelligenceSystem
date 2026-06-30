import express from "express";
import { getChunks } from "../rag/vectorStore.js";
import { getRelevantChunks } from "../rag/similarity.js";
import { getGeminiClient } from "../ai/gemini.js";
import { chatWithResume } from "../controllers/ragController.js";

const router = express.Router();

router.get("/test", (req, res) => {
    const chunks = getChunks();

    res.json({
        totalChunks: chunks.length,
        sample: chunks.slice(0, 3)
    });
});

router.post("/search", (req, res) => {
    const { question } = req.body;

    const chunks = getChunks();

    const relevant = getRelevantChunks(chunks, question);

    res.json({
        question,
        relevant
    });
});

router.post("/chat", async (req, res) => {
    console.log("CHAT ROUTE HIT");
    console.log("BODY:", req.body);
    
    try {
        const { message } = req.body;
        

        const chunks = getChunks();
        console.log("CHUNKS LENGTH:", chunks.length);

        if (!chunks.length) {
            return res.status(400).json({
                message: "No resume uploaded"
            });
        }

        const relevantChunks = getRelevantChunks(chunks, message);

        const context =
            relevantChunks.length > 0
                ? relevantChunks.join("\n")
                : "No resume context available";

        const client = getGeminiClient();

        const prompt = `
You are a resume AI assistant.

Use ONLY this resume context:

${context}

User question:
${message}

Give a helpful answer.
        `;

        const response = await client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt
        });

         console.log("GEMINI RAW RESPONSE:", JSON.stringify(response, null, 2));
        const aiText =
            response?.candidates?.[0]?.content?.parts
                ?.map(p => p.text)
                .join("") || "No response from AI";

        console.log("AI RESPONSE:", aiText);

        return res.json({
            success: true,
            reply: aiText,
            contextUsed: relevantChunks.length
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Chat failed"
        });
    }
});

export default router;