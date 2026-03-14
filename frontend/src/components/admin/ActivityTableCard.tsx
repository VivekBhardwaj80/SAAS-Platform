const data = [
  {
    name: "Anya Chen",
    type: "Mock/Live",
    status: "Completed",
    date: "07:33 AM",
    score: 82,
  },
  {
    name: "Kara Sanson",
    type: "Mock/Live",
    status: "In Progress",
    date: "07:33 PM",
    score: 75,
  },
];

export default function ActivityTable() {
  return (
    <div className="bg-[#0f1b2e] border border-white/10 rounded-xl p-6 mt-6">
      <h2 className="text-white text-lg mb-4">Recent Activity Log</h2>

      <table className="w-full text-left">
        <thead className="text-gray-400 text-sm">
          <tr>
            <th className="pb-3">Candidate</th>
            <th>Interview</th>
            <th>Status</th>
            <th>Date</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, i) => (
            <tr key={i} className="border-t border-white/5">
              <td className="py-3 text-white">{item.name}</td>
              <td className="text-gray-400">{item.type}</td>
              <td className="text-green-400">{item.status}</td>
              <td className="text-gray-400">{item.date}</td>
              <td className="text-white">{item.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}