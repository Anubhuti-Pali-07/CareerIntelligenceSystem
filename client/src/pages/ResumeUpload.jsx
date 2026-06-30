import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ResumeUpload() {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleUpload = async () => {
        if (!file) {
            setMessage("⚠️ Please select a PDF file");
            return;
        }

        const formData = new FormData();
        formData.append("resume", file);

        try {
            setLoading(true);
            setMessage("");

            const res = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/resume/upload`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            console.log("UPLOAD SUCCESS:", res.data);

            setMessage("🎉 Resume uploaded successfully!");

            // redirect after short delay
            setTimeout(() => {
                navigate("/dashboard");
            }, 1200);

        } catch (err) {
            console.error("UPLOAD ERROR:", err);

            const status = err.response?.status;

            if (status === 409) {
                setMessage("⚠️ Resume already exists (duplicate upload)");
            }
            else if (status === 503) {
                setMessage("⏳ AI service is busy. Please try again in a few seconds.");
            }
            else if (status === 500) {
                setMessage("❌ Server error. Please try again later.");
            }
            else {
                setMessage("❌ Upload failed. Check file and try again.");
            }

        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-800 flex items-center justify-center px-4">

            <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-8">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Upload Resume
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Upload your PDF resume for AI analysis
                    </p>

                </div>

                <div className="space-y-6">

                    <div>

                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Select Resume (PDF)
                        </label>

                        <input
                            type="file"
                            accept=".pdf"
                            onChange={(e) => setFile(e.target.files[0])}
                            className="w-full border border-slate-300 rounded-xl px-4 py-3 cursor-pointer
                            file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-600
                            file:px-4 file:py-2 file:text-white file:cursor-pointer
                            hover:file:bg-indigo-700"
                        />

                    </div>

                    {file && (
                        <div className="bg-slate-100 rounded-xl p-3 text-sm text-slate-700">
                            <strong>Selected File:</strong> {file.name}
                        </div>
                    )}

                    <button
                        onClick={handleUpload}
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-300"
                    >
                        {loading ? "Uploading..." : "Upload Resume"}
                    </button>

                    {message && (
                        <div
                            className={`text-center font-medium rounded-xl p-3 ${message.includes("successfully")
                                    ? "bg-green-100 text-green-700"
                                    : message.includes("already")
                                        ? "bg-yellow-100 text-yellow-700"
                                        : message.includes("busy")
                                            ? "bg-orange-100 text-orange-700"
                                            : "bg-red-100 text-red-700"
                                }`}
                        >
                            {message}
                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}