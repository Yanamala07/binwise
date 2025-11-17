import { useState, useEffect } from "react";

const quotes = [
  "Asking the AI if it's trash or treasure...",
  "Consulting with digital recycling experts...",
  "Checking if this belongs in the bin or the museum...",
  "Running it through the garbage neural network...",
  "Determining its final resting place...",
  "Is it compost? Is it trash? Stay tuned...",
  "Teaching AI the difference between trash and not-trash...",
  "Performing advanced trash analysis...",
  "Computing disposal coordinates...",
];

export default function LoadingQuotes() {
  const [quote, setQuote] = useState(quotes[0]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    }, 2000);

    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev >= 90 ? 90 : prev + 10));
    }, 200);

    return () => {
      clearInterval(quoteInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-400 italic text-center">"{quote}"</p>
      <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-emerald-500 to-green-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}