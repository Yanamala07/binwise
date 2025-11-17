import { memo } from "react";

interface StatsProps {
  total: number;
  recycling: number;
  compost: number;
  trash: number;
}

function Stats({ total, recycling, compost, trash }: StatsProps) {
  if (total === 0) return null;

  const recyclingPercent = ((recycling / total) * 100).toFixed(0);
  const compostPercent = ((compost / total) * 100).toFixed(0);

  const co2Saved = (recycling * 0.5 + compost * 0.3).toFixed(1);
  const treesEquiv = (parseFloat(co2Saved) / 21).toFixed(1);

  const getAchievement = () => {
    if (total >= 100) return "🏆 Sorting Champion";
    if (total >= 50) return "🌟 Eco Warrior";
    if (total >= 20) return "💚 Getting the hang of it";
    if (total >= 10) return "🌱 Good start";
    return "👍 Nice";
  };

  return (
    <div className="glass border-l-4 border-emerald-500 rounded-xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-100">Your Impact</h2>
        <span className="text-xs text-emerald-400 font-medium">
          {getAchievement()}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-strong rounded-lg p-4 text-center">
          <div className="text-3xl font-bold text-emerald-400">{total}</div>
          <div className="text-xs text-slate-400 mt-1">items sorted</div>
        </div>
        <div className="glass-strong rounded-lg p-4 text-center">
          <div className="text-3xl font-bold text-green-400">
            {recycling + compost}
          </div>
          <div className="text-xs text-slate-400 mt-1">diverted</div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-16 text-xs text-slate-400">Recycle</div>
          <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-500 h-full transition-all duration-1000"
              style={{ width: `${recyclingPercent}%` }}
            />
          </div>
          <div className="w-12 text-xs text-slate-400 text-right">
            {recycling}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-16 text-xs text-slate-400">Compost</div>
          <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-green-500 h-full transition-all duration-1000"
              style={{ width: `${compostPercent}%` }}
            />
          </div>
          <div className="w-12 text-xs text-slate-400 text-right">
            {compost}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-16 text-xs text-slate-400">Trash</div>
          <div className="flex-1 bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-slate-600 h-full transition-all duration-1000"
              style={{ width: `${((trash / total) * 100).toFixed(0)}%` }}
            />
          </div>
          <div className="w-12 text-xs text-slate-400 text-right">{trash}</div>
        </div>
      </div>

      <div className="bg-emerald-900/20 rounded-lg p-4 border border-emerald-700/30">
        <p className="text-xs text-emerald-400 mb-2 font-medium">
          Rough environmental math:
        </p>
        <ul className="text-xs text-slate-400 space-y-1">
          <li>• ~{co2Saved}kg CO₂ potentially saved</li>
          <li>• Equivalent to {treesEquiv} tree(s) for a day</li>
          <li className="text-slate-500 italic">
            • These numbers are very approximate
          </li>
        </ul>
      </div>

      {/* Personality touch */}
      <p className="text-xs text-slate-500 text-center italic">
        {total > 50
          ? "You're making a difference! 🌍"
          : "Keep going, every bit helps!"}
      </p>
    </div>
  );
}

export default memo(Stats);
