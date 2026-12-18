import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
    createQuestion,
    getInterviewQuestions,
    generateQuestions
} from "../controllers/interviewQuestionController.js";

const router = express.Router();

router.post("/", protect, createQuestion);
router.post("/generate/:interviewId", protect, generateQuestions);
router.get("/:interviewId", protect, getInterviewQuestions);

export default router;