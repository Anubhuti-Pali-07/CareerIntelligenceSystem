import express from "express";
import {
    uploadResume,
    getUserResumes,
} from "../controllers/resumeController.js";
import { protect } from "../middleware/auth.middleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { deleteResume } from "../controllers/resumeController.js";

const router = express.Router();

router.post(
    "/upload",
    protect,
    upload.single("resume"),
    uploadResume
);

router.get("/", protect, getUserResumes);
router.delete("/:id", protect, deleteResume);



export default router;