import FeatureCard from "../../components/admin/FeatureCard";
import StatCard from "../../components/admin/StatusCard";
import ActivityTable from "../../components/admin/ActivityTableCard";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#0b1220] via-[#08141f] to-[#131e34]">


      <div className="flex-1 p-8">


        {/* Feature Cards */}

        <div className="grid grid-cols-3 gap-6 mb-6">

          <FeatureCard
            title="Question Generator"
            description="Generate technical questions instantly."
            button="Generate Questions"
          />

          <FeatureCard
            title="Mock Interview Mode"
            description="Simulate full mock interview practice."
            button="Launch Simulation"
          />

          <FeatureCard
            title="Live AI Interview"
            description="Real-time AI video interviews & evaluation."
            button="Start Live Session"
          />

        </div>

        {/* Stats */}

        <div className="grid grid-cols-4 gap-6">
          <StatCard title="Total Users" value="12,850" change="+14.5%" />
          <StatCard title="Interviews Conducted" value="8,760" change="+18.2%" />
          <StatCard title="AI Evaluation Score" value="78.2%" change="Avg Score" />
          <StatCard title="System Usage" value="6.2k" change="Active" />
        </div>

        <ActivityTable />

      </div>

    </div>
  );
}