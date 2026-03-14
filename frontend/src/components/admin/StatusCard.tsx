type StatusProps = {
  title: string;
  value: string;
  change: string;
};

export default function StatCard({ title, value, change }: StatusProps) {
  return (
    <div className="bg-[#0f1b2e] border border-white/10 rounded-xl p-5">
      <p className="text-gray-400 text-sm">{title}</p>

      <h2 className="text-white text-2xl font-semibold mt-1">{value}</h2>

      <p className="text-green-400 text-sm mt-2">{change}</p>
    </div>
  );
}