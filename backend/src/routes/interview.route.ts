import { Router } from "express";
import isAuth from "../middleware/isAuth.js";
import {
  completeInterview,
  start,
  deleteInterview,
  generateQuestions,
  getAnalytics,
  getInterviewById,
  getInterviews,
  submitAnswer,
} from "../controllers/interview.controller.js";

const interviewRouter = Router();
interviewRouter.post("/", isAuth, start);
interviewRouter.get("/:id", isAuth, getInterviewById);
interviewRouter.get("/", isAuth, getInterviews);
interviewRouter.post("/submit/:id", isAuth, submitAnswer);
interviewRouter.post("/complete", isAuth, completeInterview);
interviewRouter.delete("/:id", isAuth, deleteInterview);
interviewRouter.post("/question", isAuth, generateQuestions);
interviewRouter.post("/analytics", isAuth, getAnalytics);

export default interviewRouter;
