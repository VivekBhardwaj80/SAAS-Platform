type Props = {
  level: "Beginner" | "Intermediate" | "Advanced";
};

export default function DifficultyBadge({ level }: Props) {

  const colors = {
    Beginner: "bg-green-500/20 text-green-400",
    Intermediate: "bg-yellow-500/20 text-yellow-400",
    Advanced: "bg-red-500/20 text-red-400"
  };

  return (
    <span className={`px-2 py-1 text-xs rounded ${colors[level]}`}>
      {level}
    </span>
  );
}