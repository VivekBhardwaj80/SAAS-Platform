type FeatureProps = {
  title: string;
  description: string;
  button: string;
};

export default function FeatureCard({
  title,
  description,
  button,
}: FeatureProps) {
  return (
    <div className="bg-[#0f1b2e] border border-white/10 rounded-xl p-6 w-full">
      <h3 className="text-white text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm mb-4">{description}</p>

      <button className="bg-gradient-to-r from-cyan-500 to-purple-500 px-4 py-2 rounded-lg text-white text-sm cursor-pointer">
        {button}
      </button>
    </div>
  );
}
