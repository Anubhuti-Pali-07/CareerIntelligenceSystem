import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

console.log("I AM INSIDE CHAT.JSX");

export default function Chat() {
    console.log("CHAT COMPONENT RENDERED");
    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([]);
    const navigate = useNavigate();

    const testBackend = async () => {
        if (!message.trim()) return;

        const userMessage = message;

        // Show user's message immediately
        setChat(prev => [
            ...prev,
            { role: "You", text: userMessage }
        ]);

        setMessage("");

        try {
            const res = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/rag/chat`,
                { message: userMessage }
            );

            console.log("RESPONSE:", res.data);

            setChat(prev => [
                ...prev,
                {
                    role: "AI",
                    text: res.data.reply
                }
            ]);

        } catch (err) {
            console.log("ERROR:", err.response?.data || err.message);

            setChat(prev => [
                ...prev,
                {
                    role: "AI",
                    text: "AI is currently busy. Retrying in a moment..."
                }
            ]);
        }
    };


return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-800 flex flex-col">

            {/* HEADER */}
            <div className="flex items-center justify-between px-6 py-4 bg-white/10 backdrop-blur border-b border-white/20 text-white">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
                >
                    ← Back
                </button>

                <h2 className="text-xl font-bold tracking-wide">
                    RESUME CHAT
                </h2>

                <div className="w-20" />
            </div>

            {/* CHAT BOX */}
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">

                {chat.length === 0 && (
                    <div className="text-center text-white/70 mt-10">
                        Ask anything about your resume 
                    </div>
                )}

                {chat.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${
                            msg.role === "You"
                                ? "justify-end"
                                : "justify-start"
                        }`}
                    >
                        <div
                            className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-md text-sm whitespace-pre-wrap
                            ${
                                msg.role === "You"
                                    ? "bg-indigo-600 text-white rounded-br-none"
                                    : "bg-white text-slate-800 rounded-bl-none"
                            }`}
                        >
                            <div className="text-xs opacity-60 mb-1">
                                {msg.role}
                            </div>
                            {msg.text}
                        </div>
                    </div>
                ))}

            </div>

            {/* INPUT AREA */}
            <div className="p-4 bg-white/10 backdrop-blur border-t border-white/20">
                <div className="flex gap-3 max-w-4xl mx-auto">

                    <input
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 px-4 py-3 rounded-xl outline-none bg-white text-slate-800 shadow-md"
                    />

                    <button
                        onClick={testBackend}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition"
                    >
                        Send
                    </button>

                </div>
            </div>

        </div>
    );
}