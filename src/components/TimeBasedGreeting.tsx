import { useMemo } from "react";

export default function TimeBasedGreeting() {
  const message = useMemo(() => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      return {
        greeting: "Morning sorting session?",
        emoji: "☕",
        tip: "Coffee grounds go in compost, by the way",
      };
    } else if (hour >= 12 && hour < 17) {
      return {
        greeting: "Afternoon clean-up?",
        emoji: "🌤️",
        tip: "That takeout container? Rinse it first",
      };
    } else if (hour >= 17 && hour < 22) {
      return {
        greeting: "Evening tidying?",
        emoji: "🌙",
        tip: "Pizza boxes with grease = trash, not recycling",
      };
    } else {
      return {
        greeting: "Late night organizing?",
        emoji: "🦉",
        tip: "You're dedicated. Also, get some sleep",
      };
    }
  }, []);

  return (
    <div className="glass rounded-xl p-4 mb-6 border-l-4 border-emerald-500">
      <div className="flex items-start gap-3">
        <span className="text-2xl">{message.emoji}</span>
        <div>
          <p className="text-sm font-medium text-slate-300 mb-1">
            {message.greeting}
          </p>
          <p className="text-xs text-slate-500">{message.tip}</p>
        </div>
      </div>
    </div>
  );
}