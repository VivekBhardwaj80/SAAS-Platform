import { Response, Request } from "express";
import IResponse from "../interfaces/response.js";
import Interview from "../Models/interview.model.js";
import { evaluateAnswer, generate, generateFinalReport } from "../services/ai.service.js";

const start = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, level, field, count, mode, answer } = req.body;
    const userId = req.user.id;
    if (!title || !level || !field || !count || !mode) {
      res.status(400).json({
        success: false,
        message: `all field are required`,
      } as IResponse);
      return;
    }
    const validLevels = ["junior", "mid", "senior"];
    if (!validLevels.includes(level)) {
      res.status(400).json({
        success: false,
        message: "invalid interview level",
      } as IResponse);
      return;
    }
    const validModes = ["practice", "mock", "live"];
    if (!validModes.includes(mode)) {
      res.status(400).json({
        success: false,
        message: "invalid interview mode",
      } as IResponse);
      return;
    }
    let formateQuestions: any[] = [];
    if (mode === "mock" || mode === "practice") {
      const questions = await generate(count, level, field);
      if (!questions && questions === undefined) {
        res.status(400).json({
          success: false,
          message: "something wrong to generate question and answers",
        } as IResponse);
        return;
      }
      formateQuestions = questions.map((q: any) => ({
        question: q.question || q.questions,
        answer: mode === "practice" ? q.answer : undefined,
        score: 0,
        feedback: "",
      }));
    }
    const totalScore = 0;
    const percentageScore = 0;
    const interview = await Interview.create({
      user: userId,
      level,
      title,
      totalScore,
      percentageScore,
      questions: formateQuestions,
      mode,
      startAt: new Date(),
      completeAt: null,
      durationInSeconds: 0,
    });
    res.status(201).json({
      success: true,
      message: "Interview session created successfully",
      data: interview,
    } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "error",
      error: error.message,
    } as IResponse);
  }
};

const getInterviewById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    if (!id) {
      res
        .status(400)
        .json({ success: false, message: "Id not provided" } as IResponse);
      return;
    }
    const interview = await Interview.findById(id);
    if (!interview) {
      res
        .status(400)
        .json({ success: false, message: "Interview not found" } as IResponse);
      return;
    }
    res.status(200).json({ success: true, data: interview } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "error to get interview",
      error: error.message,
    } as IResponse);
  }
};

const getInterviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = req.user.id;
    const interviews = await Interview.find({ user });
    if (interviews.length === 0) {
      res
        .status(400)
        .json({ success: false, message: "Interview not found" } as IResponse);
      return;
    }
    res.status(200).json({ success: true, data: interviews } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "error to get interviews",
      error: error.message,
    } as IResponse);
  }
};

const submitAnswer = async (req: Request, res: Response): Promise<void> => {
  try {
    const { interviewId } = req.params;
    const { questionIndex, answer } = req.body;
    if (!interviewId || questionIndex === undefined || !answer) {
      res.status(400).json({
        success: false,
        message: "Missing required fields",
      } as IResponse);
      return;
    }
    const interview = await Interview.findById(interviewId);
    if (!interview) {
      res
        .status(400)
        .json({ success: false, message: "interview not found" } as IResponse);
      return;
    }
    const question = interview.questions[questionIndex];
    if (!question) {
      res
        .status(400)
        .json({ success: false, message: "Question not found" } as IResponse);
      return;
    }
    question.answer = answer;
    if (interview.mode === "mock") {
      const { score, feedback } = await evaluateAnswer(
        question.question,
        answer,
        interview.level,
        "general",
      );
      ((question.score = score), (question.feedback = feedback));
      interview.totalScore += score;
    } else {
      ((question.score = 0),
        (question.feedback = "practice mode — no evaluation"));
    }
    await interview?.save();
    res
      .status(200)
      .json({ success: true, message: "Answer submitted" } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "error to submitAnswer",
      error: error.message,
    } as IResponse);
  }
};

const completeInterview = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { completeDate, durationInSeconds, totalScore, percentageScore } =
      req.body;
    const user = req.user.id;
    if (
      !completeDate ||
      !durationInSeconds ||
      !totalScore ||
      !percentageScore
    ) {
      res
        .status(400)
        .json({ success: false, message: "Something wrong" } as IResponse);
      return;
    }
    const interview = await Interview.findOne({ user });
    if (!interview) {
      res
        .status(400)
        .json({ success: false, message: "interview not found!" } as IResponse);
      return;
    }
    interview.completeAt = completeDate;
    interview.durationInSeconds = durationInSeconds;
    interview.totalScore = totalScore;
    interview.percentageScore = percentageScore;
    if(interview.mode === "mock"){
      const report = await generateFinalReport(interview);
      (interview as any).finalReport = report;
    }
    interview.status = "completed"
    await interview.save();
    res.status(200).json({
      success: true,
      message: "Interview completed successfully",
      data: interview,
    } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "complete interview error!",
      error: error.message,
    } as IResponse);
  }
};

const deleteInterview = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const interview = await Interview.findByIdAndDelete(id);
    if (!interview) {
      res
        .status(400)
        .json({ success: false, message: "interview not found!" } as IResponse);
      return;
    }
    res.status(200).json({
      success: true,
      message: `Interview delete successfully`,
    } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "delete interview error!",
      error: error.message,
    } as IResponse);
  }
};

const generateQuestions = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { count, field, level, answer } = req.body;
    if (!field || !level) {
      res.status(400).json({
        success: false,
        message: "all field are required",
      } as IResponse);
      return;
    }
    const validLevels = ["junior", "mid", "senior"];
    if (!validLevels.includes(level)) {
      res.status(400).json({
        success: false,
        message: "Please enter valid level",
      } as IResponse);
      return;
    }
    const question = await generate(count, level, field);
    if (!question && question === undefined) {
      res.status(400).json({
        success: false,
        message: "something wrong",
      } as IResponse);
      return;
    }
    res.status(200).json({ success: true, data: question } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "generate interview questions error!",
      error: error.message,
    } as IResponse);
  }
};

const getAnalytics = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = req.user.id;
    const interviews = await Interview.find({ user })
      .select("-password")
      .lean();
    if (!interviews || interviews.length === 0) {
      res
        .status(400)
        .json({ success: false, message: "analytics not found" } as IResponse);
      return;
    }
    const totalScore = interviews.reduce(
      (acc, interview) => acc + (interview.totalScore || 0),
      0,
    );
    const totalPercentage = interviews.reduce(
      (acc, interview) => acc + (interview.percentageScore || 0),
      0,
    );
    const totalInterview = interviews.length;
    const averageScore = totalScore / totalInterview;
    const averagePercentage = totalPercentage / totalInterview;
    res.status(200).json({
      success: true,
      data: { averageScore, totalInterview, averagePercentage },
    } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "something error in get Analytics",
      error: error.message,
    } as IResponse);
  }
};

export {
  start,
  getInterviewById,
  getInterviews,
  submitAnswer,
  completeInterview,
  deleteInterview,
  generateQuestions,
  getAnalytics,
};
