import "./config/env.js";   // MUST be FIRST
import express from "express";
import cors from "cors";

import connectDB from "./config/mongodb.js";
import authRoutes from "./routes/auth.routes.js";
import { protect } from "./middleware/auth.middleware.js";
import path from "path";
import resumeRoutes from "./routes/resumeRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import ragRoutes from "./routes/ragRoutes.js";
import { initVectorStore } from "./rag/vectorStore.js";




const app = express();



app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/ai", aiRoutes);

app.use("/api/rag", ragRoutes);
app.get("/api/dashboard", protect, (req, res) => {
  res.json({
    message: "Welcome to dashboard",
    user: req.user
  });
});

app.get("/", (req, res) => {
  res.send("Career Intelligence API Running");
});

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {

  console.log("MongoDB Connected");

  await initVectorStore(); // initialize AFTER DB

  console.log("Vector Store Initialized");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

}).catch((err) => {
  console.error("Server startup failed:", err);
});



