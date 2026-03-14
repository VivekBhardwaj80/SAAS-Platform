import { model, Schema } from "mongoose";
import interviewInterface from "../interfaces/interview.interface.js";

const interviewSchema = new Schema<interviewInterface>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    level: { type: String, enum: ["junior", "mid", "senior"], required: true },
    mode: {
      type: String,
      enum: ["practice", "mock", "live"],
      required: true,
      default: "practice",
    },
    questions: [
      {
        question: { type: String, required: true },
        answer: { type: String },
        score: { type: Number },
        feedback: { type: String },
        timeTakenInSeconds: { type: Number },
      },
    ],
    totalScore: { type: Number, required: true },
    percentageScore: { type: Number, required: true },
    currentQuestionIndex: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["in-progress", "completed"],
      default: "in-progress",
    },
    startAt: { type: Date },
    completeAt: { type: Date },
    durationInSeconds: { type: Number },
  },
  { timestamps: true },
);

const Interview = model<interviewInterface>("Interview", interviewSchema);
export default Interview;
