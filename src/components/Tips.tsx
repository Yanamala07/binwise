import { useState, useEffect, memo } from "react";

const tips = [
  {
    title: "Clean Before Recycling",
    description:
      "Rinse containers to remove food residue. Dirty items can contaminate entire recycling batches.",
    icon: "🧼",
  },
  {
    title: "Keep Lids Separate",
    description:
      "Bottle caps often use different plastic types. Check local guidelines for cap recycling.",
    icon: "🔴",
  },
  {
    title: "No Plastic Bags",
    description:
      "Plastic bags can jam recycling machinery. Return them to grocery store collection bins.",
    icon: "🛍️",
  },
  {
    title: "Compost Coffee Grounds",
    description:
      "Coffee grounds are excellent for composting. They add nitrogen to your compost pile.",
    icon: "☕",
  },
  {
    title: "Pizza Boxes",
    description:
      "Greasy pizza boxes cannot be recycled. Tear off clean parts to recycle, compost the rest.",
    icon: "🍕",
  },
  {
    title: "Batteries Separate",
    description:
      "Never throw batteries in regular trash or recycling. Take them to special collection centers.",
    icon: "🔋",
  },
];

function Tips() {
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % tips.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const tip = tips[currentTip];

  return (
    <div className="bg-linear-to-br from-emerald-900/20 to-emerald-800/10 border border-emerald-700/50 rounded-lg p-6 mb-6">
      <div className="flex items-start gap-4">
        <div className="text-4xl">{tip.icon}</div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-emerald-400 mb-2">
            💡 Pro Tip: {tip.title}
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {tip.description}
          </p>
        </div>
      </div>
      <div className="flex gap-1 mt-4">
        {tips.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentTip(index)}
            className={`h-1 flex-1 rounded transition-all ${
              index === currentTip ? "bg-emerald-500" : "bg-slate-700"
            }`}
            aria-label={`Show tip ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default memo(Tips);