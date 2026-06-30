import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        resumesUploaded: 0,
        applications: 0,

        interviewReadiness: null,
    });

    const [resumes, setResumes] = useState([]);
    const [selectedResume, setSelectedResume] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            setLoading(true);

            // 📊 Dashboard stats
            const statsRes = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/dashboard`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            setStats(statsRes.data.stats);

            // 📂 Resumes
            const resumeRes = await axios.get(
                `${import.meta.env.VITE_API_URL}/api/resume`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            const data = resumeRes.data;

            setResumes(data);

            // 👉 auto-select latest resume
            setSelectedResume(data?.[0] || null);

        } catch (err) {
            console.error("Dashboard error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchData();
    }, [token]);

    // 🗑️ Delete resume
    const handleDelete = async (id) => {
        try {
            await axios.delete(
                 `${import.meta.env.VITE_API_URL}/api/resume/${id}`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            fetchData();
        } catch (err) {
            console.error("Delete error:", err);
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    if (loading)
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-800">
                <h2 className="text-3xl font-bold text-white">
                    Loading Dashboard...
                </h2>
            </div>
        );
    

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-800 p-6 md:p-10">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">

                <div>

                    <h1 className="text-4xl font-bold text-white">
                        Career Intelligence Dashboard
                    </h1>

                    <p className="text-indigo-200 mt-2 text-lg">
                        Welcome, {user?.name} 👋
                    </p>

                </div>

                <button
                    onClick={handleLogout}
                    className="mt-5 md:mt-0 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl shadow-lg transition"
                >
                    Logout
                </button>

            </div>

            {/* 📊 STATS */}
            <h2 className="text-2xl font-bold text-white mb-6">
                Dashboard Statistics
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <p className="text-slate-500"> Resumes</p>
                    <h2 className="text-3xl font-bold mt-2">
                        {stats?.resumesUploaded ?? 0}
                    </h2>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <p className="text-slate-500"> Applications</p>
                    <h2 className="text-3xl font-bold mt-2">
                        {stats?.applications ?? 0}
                    </h2>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <p className="text-slate-500"> ATS Score</p>
                    <h2 className="text-3xl font-bold mt-2">

                        {selectedResume?.aiAnalysis?.atsScore ||
                            selectedResume?.aiAnalysis?.overallScore ||
                            "N/A"}

                    </h2>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <p className="text-slate-500"> Interview Readiness</p>
                    <h2 className="text-3xl font-bold mt-2">

                        {stats?.resumesUploaded > 0
                            ? stats?.interviewReadiness
                            : "N/A"}

                    </h2>
                </div>

            </div>

            {/* 📂 RESUME LIST */}
            <h2 className="text-2xl font-bold text-white mb-5">
                Uploaded Resumes
            </h2>

            {resumes.length === 0 ? (
                <p className="text-white text-lg">
                    No resumes uploaded yet.
                </p>
            ) : (
                resumes.map((r) => (
                    <div
                        key={r._id}
                        className={`flex items-center justify-between p-5 rounded-2xl shadow-md mb-4 transition cursor-pointer
                         ${selectedResume?._id === r._id
                                ? "bg-indigo-100 border-2 border-indigo-500"
                                : "bg-white hover:bg-slate-100"
                            }`}
                    >
                        <span
                            onClick={() => setSelectedResume(r)}
                            className="text-lg font-semibold text-indigo-700 hover:text-indigo-900 transition"
                        >
                            {r.originalName}
                        </span>

                        <button
                            onClick={() => handleDelete(r._id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}

            <div className="my-10"></div>

            {/* 🤖 AI ANALYSIS SECTION */}
            <h2 className="text-2xl font-bold text-white mt-10 mb-5">
                AI Resume Analysis
            </h2>

            {selectedResume?.aiAnalysis ? (
                <div className="bg-white rounded-3xl shadow-xl p-8 mt-6">

                    <h3 className="text-3xl font-bold text-indigo-700 mb-6">
                        Overall AI Score
                    </h3>

                    <p className="text-2xl font-bold text-slate-800">
                        {selectedResume.aiAnalysis.overallScore}/100
                    </p>

                    <div className="mb-8">
                        <h4 className="text-xl font-semibold text-slate-800 mb-2">
                            Summary
                        </h4>

                        <p className="text-slate-600 leading-7">
                            {selectedResume.aiAnalysis.summary}
                        </p>
                    </div>

                    <div className="mt-8">
                        <h4 className="text-xl font-semibold text-slate-800 mb-3">Strengths</h4>
                        <ul className="list-disc pl-6 space-y-2 text-slate-700">
                            {selectedResume.aiAnalysis.strengths?.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-8">
                        <h4 className="text-xl font-semibold text-slate-800 mb-3">Weaknesses</h4>
                        <ul className="list-disc pl-6 space-y-2 text-slate-700">
                            {selectedResume.aiAnalysis.weaknesses?.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-8">
                        <h4 className="text-xl font-semibold text-slate-800 mb-3"> Suggestions</h4>
                        <ul className="list-disc pl-6 space-y-2 text-slate-700">
                            {selectedResume.aiAnalysis.suggestions?.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>

                </div>
            ) : (
                <p className="text-white text-lg">
                    Upload a resume to view AI analysis.
                </p>
            )}

            <div className="my-10"></div>

            {/* 🔘 ACTIONS */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">

                <button
                    onClick={() => navigate("/upload")}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl shadow-lg transition"
                >
                    Upload Resume
                </button>

                <button
                    onClick={() => navigate("/chat")}
                    className="flex-1 bg-indigo-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg transition"
                >
                    Resume Chat
                </button>

            </div>
        </div>
    );
}