import { GoogleGenAI } from "@google/genai";
import { config } from "dotenv";
config();

const ai = new GoogleGenAI({});

export const generate = async (
  count: number,
  level: "junior" | "mid" | "senior",
  field: string,
) => {
  console.log(count, level, field);
  const prompt = `Generate ${count ? count : 10} ${level}-level technical interview questions of ${field}. Return the result as valid JSON array of objects.
  Each object must have the following field:
  {
  "questions":"string",
  "answer":"string",
  "level":${level},
  } 
  Don not include any extra text, markdown, or explanations - only valid JSON.`;
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  try {
    const cleaned = result.text
      ?.replace(/```json/g, "")
      ?.replace(/```/g, "")
      ?.trim();
    const json = JSON.parse(cleaned || "[]");
    return json;
  } catch (error) {
    throw new Error("Field to parse Gemini response");
  }
};

export const evaluateAnswer = async (
  question: string,
  answer: string,
  level: "junior" | "mid" | "senior",
  field: string,
) => {
  const prompt = ` You are a ${level}-level ${field} interviewer.
  Evaluate the candidate's answer for correctness, clarity, and completeness.
  Question:${question}
  Candidate answer:${answer}
  Return JSON only:
  {
  "score":number(0-10),
  "feedback":"one-sentence constructive feedback"
  }`;
  const result = await ai.models.generateContent({
    model: "genimi-3-flash-preview",
    contents: prompt,
  });
  try {
    const cleaned = result.text
      ?.replace(/```json/g, "")
      ?.replace(/```/g, "")
      ?.trim();
    const json = JSON.parse(cleaned || "{}");
    return json;
  } catch (error) {
    console.error("Failed to parse evaluation result:", error);
    return { score: 0, feedback: "Error parsing AI response" };
  }
};

export const generateFinalReport = async (interview: any) => {
  const prompt = `Analyze the following mock interview results and provide an overall evaluation.
 interview data:${JSON.stringify(interview.questions, null, 2)}
 Return JSON only
 {
 "overallRating": number (0-10),
"strengths": [string],
"weaknesses": [string],
"areasToImprove": [string],

 }`;
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });
  try {
    const cleaned = result.text
      ?.replace(/```json/g, "")
      ?.replace(/```/g, "")
      ?.trim();
    const json = JSON.parse(cleaned || "{}");
    return json;
  } catch (error) {
    console.error("Failed to parse report:", error);
    return {
      overallRating: 0,
      strengths: [],
      weaknesses: [],
      areasToImprove: [],
    };
  }
};
