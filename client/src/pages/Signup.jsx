import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSignup = async () => {
    try {
      console.log("Sending:", form);

      const res = await signup(form);

      console.log("Signup Success:", res);

      alert("Signup Successful!");

      navigate("/login");
    } catch (err) {
      console.log("Signup Error:", err);
      console.log(err.response?.data);

      alert(err.response?.data?.message || "Signup Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-800 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 p-8">

        {/* Heading */}

        <div className="text-center mb-8">

          <h1 className="text-4xl font-extrabold text-slate-800">
            Career Intelligence
          </h1>

          <p className="text-slate-500 mt-2">
            AI Powered Resume Analyzer
          </p>

        </div>

        {/* Form */}

        <div className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          <button
            onClick={handleSignup}
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-300"
          >
            Create Account
          </button>

        </div>

        {/* Footer */}

        <div className="text-center mt-8">

          <p className="text-slate-600">
            Already have an account?
          </p>

          <Link
            to="/login"
            className="text-indigo-600 font-semibold hover:text-indigo-800 hover:underline transition"
          >
            Login Here
          </Link>

        </div>

      </div>

    </div>
  );
}