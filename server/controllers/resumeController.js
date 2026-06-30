import Resume from "../models/Resume.js";
import { extractTextFromPDF } from "../utils/pdfParser.js";
import path from "path";
import fs from "fs/promises";
import { calculateATSScore } from "../utils/atsEngine.js";
import { getGeminiClient } from "../ai/gemini.js";
import { resumeAnalysisPrompt } from "../prompts/resumePrompt.js";
import { getRelevantContext } from "../rag/ragService.js";
import { chunkText } from "../rag/chunkResume.js";
import { addChunks } from "../rag/vectorStore.js";

export const uploadResume = async (req, res) => {
    let filePath = req.file?.path;

    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        // 1. Extract text
        const parsedText = await extractTextFromPDF(filePath);
        // 🔥 RAG STEP STARTS HERE
        console.log("TEXT LENGTH:", parsedText.length);

        if (!parsedText || parsedText.trim().length === 0) {
            throw new Error("PDF text extraction failed");
        }

        const chunks = chunkText(parsedText);

        console.log("CHUNKS GENERATED:", chunks.length);

       addChunks(chunks);
        // 🔥 RAG STEP ENDS HERE

        // 2. ATS (local logic)
       const atsResult = calculateATSScore(parsedText);

        // 3. Gemini AI
        const client = getGeminiClient();

        const context = await getRelevantContext(parsedText);

        const response = await client.models.generateContent({
            model: "gemini-2.5-flash",
            contents: resumeAnalysisPrompt(parsedText, context),
        });

        let aiResponse = response.text.trim();

        aiResponse = aiResponse
           .replace(/```json/g, "")
           .replace(/```/g, "")
            .trim();

        const analysis = JSON.parse(aiResponse);

        // 4. Save DB ONLY after success
        const resume = await Resume.create({
            userId: req.user.id,
            filename: req.file.filename,
            originalName: req.file.originalname,
            extractedText: parsedText,
            atsScore: atsResult.score,
            matchedSkills: atsResult.matchedSkills,
           missingSkills: atsResult.missingSkills,
            aiAnalysis: analysis
        });

        return res.status(201).json({
            success: true,
            resume,
            aiAnalysis: analysis
        });

    } catch (error) {
        console.error("UPLOAD ERROR:", error);

        // cleanup file if failure
        try {
            if (filePath) {
               await fs.unlink(filePath);
            }
        } catch (e) { }

        return res.status(500).json({
            message: "Upload failed due to AI/service error"
        });
    }
};


// ===============================
// 📄 GET USER RESUMES
// ===============================
export const getUserResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({
            userId: req.user.id,
        }).sort({ createdAt: -1 });

        res.status(200).json(resumes);

    } catch (error) {
        console.error("Fetch Error:", error);
        res.status(500).json({
            message: "Server Error",
        });
    }
};

//delete resume

export const deleteResume = async (req, res) => {
    try {
        const resumeId = req.params.id;

        // 1. Find resume
        const resume = await Resume.findOne({
            _id: resumeId,
            userId: req.user.id, // IMPORTANT: ownership check
        });

        if (!resume) {
            return res.status(404).json({
                message: "Resume not found",
            });
        }

        // 2. Build correct file path
        const filePath = path.join(process.cwd(), "uploads", resume.filename);

        // 3. Delete file from server
        try {
            await fs.unlink(filePath);
            console.log("File deleted from uploads folder");
        } catch (fileErr) {
            console.log("File already missing or not found:", fileErr.message);
        }

        // 4. Delete from MongoDB
        await Resume.deleteOne({ _id: resumeId });

        return res.status(200).json({
            success: true,
            message: "Resume deleted successfully from DB and uploads",
        });

    } catch (error) {
        console.error("Delete Error:", error);
        return res.status(500).json({
            message: "Server Error while deleting resume",
        });
    }
};