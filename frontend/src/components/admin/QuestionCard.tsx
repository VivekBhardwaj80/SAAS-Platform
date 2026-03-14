import { ClipboardIcon } from "@heroicons/react/24/outline";
import DifficultyBadge from "./DifficultyBadge";
import { useState } from "react";

type QuestionProps = {
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
};



export default function QuestionCard({ title, level, description }: QuestionProps) {
  return (
    <div className="bg-[#0f1b2e] border border-white/10 rounded-xl p-5">

      <div className="flex justify-between items-start mb-2">
        <h3 className="text-white text-sm font-medium leading-relaxed">
          {title}
        </h3>

        <button className="text-gray-400 hover:text-white">
          <ClipboardIcon className="w-4 h-4" />
        </button>
      </div>

      <DifficultyBadge level={level} />

      <p className="text-gray-400 text-sm mt-3">
        {description}
      </p>

    </div>
  );
}