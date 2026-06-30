import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        filename: {
            type: String,
            required: true,
        },

        originalName: {
            type: String,
            required: true,
        },

        extractedText: {
            type: String,
            default: "",
        },

        // 🔥 ADD ATS FIELDS (THIS IS THE FIX)
        atsScore: {
            type: Number,
            default: 0,
        },

        matchedSkills: {
            type: [String],
            default: [],
        },

        missingSkills: {
            type: [String],
            default: [],
        },

        aiAnalysis: {
            type: Object,
            default: null,
        },



        uploadDate: {
            type: Date,
            default: Date.now,
        },

    },
    {
        timestamps: true,
    }
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;