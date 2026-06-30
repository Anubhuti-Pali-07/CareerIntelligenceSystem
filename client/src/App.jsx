import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import ResumeUpload from "./pages/ResumeUpload";
import Chat from "./pages/Chat";

function App() {
  return (
    
    

    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/upload" element={<ResumeUpload />} />
      <Route path="/chat" element={<Chat />} />

      <Route
        path="/dashboard" element={<Dashboard />}/>
    </Routes>

  );
}

export default App;
