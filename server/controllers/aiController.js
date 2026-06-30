import Resume from "../models/Resume.js";
import { getGeminiClient } from "../ai/gemini.js";
import { resumeAnalysisPrompt } from "../prompts/resumePrompt.js";
import mongoose from "mongoose";

export const analyzeResume = async (req, res) => {
    try {
        const { resumeId } = req.body;

        if (!resumeId) {
            return res.status(400).json({
                message: "Resume ID is required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(resumeId)) {
            return res.status(400).json({
                message: "Invalid Resume ID"
            });
        }

        const resume = await Resume.findById(resumeId);

        if (!resume) {
            return res.status(404).json({
                message: "Resume not found"
            });
        }

        // =========================
        // GEMINI CALL (SAFE)
        // =========================
        const client = getGeminiClient();

        let analysis = null;

        try {
            const response = await client.models.generateContent({
                model: "gemini-2.5-flash",
                contents: resumeAnalysisPrompt(resume.extractedText),
            });

            let aiResponse = response.text.trim();

            aiResponse = aiResponse
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            analysis = JSON.parse(aiResponse);

        } catch (aiError) {
            console.error("Gemini failed:", aiError);

            // fallback so system never breaks
            analysis = {
                atsScore: 0,
                overallScore: 0,
                summary: "AI temporarily unavailable",
                strengths: [],
                weaknesses: [],
                suggestions: []
            };
        }

        // =========================
        // SAVE TO DB (ONLY ONCE)
        // =========================
        resume.aiAnalysis = analysis;
        await resume.save();

        console.log("========== AI RESPONSE ==========");
        console.log(analysis);
        console.log("=================================");

        return res.status(200).json({
            success: true,
            analysis
        });

    } catch (error) {
        console.error("SERVER ERROR:", error);

        return res.status(500).json({
            message: "Server Error"
        });
    }
};