import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
    createInterview,
    getMyInterviews,
    getInterviewById,
    updateInterview,
    deleteInterview,
} from "../controllers/interviewController.js";

const router = express.Router();

router.post("/", protect, createInterview);
router.get("/my-interviews", protect, getMyInterviews);
router.get("/:id", protect, getInterviewById);
router.put("/:id", protect, updateInterview);
router.delete("/:id", protect, deleteInterview);

export default router;