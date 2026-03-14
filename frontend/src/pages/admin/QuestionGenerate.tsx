import React, { useState } from "react";
import QuestionCard from "../../components/admin/QuestionCard";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../app/store";

export default function QuestionGenerator() {
  const dispatch = useDispatch<AppDispatch>
  const [questionTitle, setQuestionTitle] = useState<string>("");
  const [questionLevel, setQuestionLevel] = useState<string>("beginner");

  const handleGenerateQuestions = ()=>{
    
  }

  return (
    <div className="flex min-h-screen bg-linear-to-br from-[#0a111c] via-[#0b1728] to-[#111c33]">
      <div className="flex-1 p-8">
        {/* INPUT AREA */}

        <div className="flex items-center gap-4 mb-6">
          <input
            className="flex-1 bg-[#0f1b2e] border border-white/10 rounded-lg px-4 py-3 text-white"
            placeholder="e.g., React Hooks, Node.js Authentication"
            value={questionTitle}
            onChange={(e) => setQuestionTitle(e.target.value)}
          />

          <select
            className="bg-[#0f1b2e] border border-white/10 text-white px-3 py-3 rounded-lg"
            onChange={(e) => setQuestionLevel(e.target.value)}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>

          <button className="bg-linear-to-r from-cyan-500 to-purple-500 px-6 py-3 rounded-lg text-white">
            Generate Questions
          </button>
        </div>

        {/* QUESTIONS GRID */}

        <div className="grid grid-cols-2 gap-6">
          <QuestionCard
            level="Intermediate"
            title="What are the specific performance trade-offs between Client-Side Rendering (CSR) and Server-Side Rendering (SSR) in React?"
            description="Explain how CSR and SSR impact performance, SEO, initial load time and user experience."
          />

          <QuestionCard
            level="Intermediate"
            title="What is code splitting and how does it improve React performance?"
            description="Explain dynamic imports, bundle optimization, lazy loading and how code splitting reduces initial load time."
          />

          <QuestionCard
            level="Advanced"
            title="Explain the difference between shallow rendering and full rendering in React testing."
            description="Describe shallow rendering in React Testing Library and when full DOM rendering should be used."
          />

          <QuestionCard
            level="Advanced"
            title="Discuss the security considerations for handling user input in React."
            description="Explain XSS prevention, input sanitization, escaping output and secure data handling."
          />

          <QuestionCard
            level="Intermediate"
            title="How does the React Context API solve the problem of prop drilling?"
            description="Explain global state sharing and when context should replace props."
          />

          <QuestionCard
            level="Beginner"
            title="What are the differences between a functional component and a class component?"
            description="Explain hooks, lifecycle differences and modern React development practices."
          />
        </div>
      </div>
    </div>
  );
}
