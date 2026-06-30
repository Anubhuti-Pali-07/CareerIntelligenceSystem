import Resume from "../models/Resume.js";

export const getDashboard = async (req, res) => {
    try {
        const resumes = await Resume.find({ userId: req.user.id })
            .sort({ createdAt: -1 });

        const latest = resumes?.[0];

        const ai = latest?.aiAnalysis ?? {};

        const atsScore =
            ai.atsScore ??
            ai.overallScore ??
            latest?.atsScore ??
            0;

        let interviewReadiness = "Not Available";

        const overallScore = ai.overallScore ?? atsScore;

        if (typeof overallScore === "number") {
            if (overallScore >= 70) {
                interviewReadiness = "Ready";
            } else if (overallScore >= 50) {
                interviewReadiness = "Needs Improvement";
            } else {
                interviewReadiness = "Not Ready";
            }
        }

        return res.status(200).json({
            success: true,
            stats: {
                resumesUploaded: resumes.length || 0,
                applications: 0,
                atsScore,
                interviewReadiness
            },
            resumes
        });

    } catch (error) {
        console.error("DASHBOARD ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Dashboard failed"
        });
    }
};