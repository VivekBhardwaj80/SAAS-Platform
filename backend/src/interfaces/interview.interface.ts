import { Document, Types } from "mongoose";

export type interviewLevel = "junior" | "mid" | "senior";
export type interviewStatusType = "in-progress" | "completed";
export type interviewMode = "practice" | "mock" | "live";
export interface interviewStatus {
  question: string;
  answer?: string;
  score?: number;
  feedback?: string;
  timeTakenInSeconds?: number;
}

interface interviewInterface extends Document {
  user: Types.ObjectId;
  mode: interviewMode;
  title: string;
  level: interviewLevel;
  questions: interviewStatus[];
  currentQuestionIndex: number;
  status: interviewStatusType;
  totalScore: number;
  percentageScore: number;
  startAt?: Date;
  completeAt?: Date | null;
  durationInSeconds?: number;
}
export default interviewInterface;
