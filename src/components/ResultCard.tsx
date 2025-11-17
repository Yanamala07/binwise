import { memo } from "react";
import type { ClassificationResult } from "../types/classification";
import { getBinExplanation } from "../utils/labelMapping";
import LoadingQuotes from "./LoadingQuotes";

interface ResultCardProps {
  imageUrl: string;
  result?: ClassificationResult | null;
  isLoading?: boolean;
  error?: string | null;
}

const BIN_ICONS = {
  Recycling: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      />
    </svg>
  ),
  Compost: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
      />
    </svg>
  ),
  Trash: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
      />
    </svg>
  ),
};

const BIN_COLORS = {
  Recycling: "bg-blue-900/30 text-blue-400 border-blue-700",
  Compost: "bg-green-900/30 text-green-400 border-green-700",
  Trash: "bg-slate-800 text-slate-400 border-slate-700",
};

const getConfidenceMessage = (confidence: string) => {
  if (confidence === "high") {
    return [
      "Pretty sure about this one",
      "Yep, that's the one",
      "Confident call",
    ][Math.floor(Math.random() * 3)];
  } else if (confidence === "medium") {
    return ["Probably this, but double-check", "Likely this bin", "Best guess"][
      Math.floor(Math.random() * 3)
    ];
  } else {
    return [
      "Honestly not sure",
      "Might want to verify this",
      "Take this with a grain of salt",
    ][Math.floor(Math.random() * 3)];
  }
};

function ResultCard({ imageUrl, result, isLoading, error }: ResultCardProps) {
  return (
    <div className="glass border border-slate-700 rounded-2xl overflow-hidden card-3d">
      <div className="relative">
        <img
          src={imageUrl}
          alt="Selected waste item"
          className="w-full h-72 object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-6">
        {isLoading && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-amber-900/30 rounded-xl flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7 text-amber-400 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-400 mb-1">Analyzing...</p>
                <h3 className="text-xl font-bold text-slate-200">
                  Thinking hard about this one
                </h3>
              </div>
            </div>
            <LoadingQuotes />
          </div>
        )}

        {error && (
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-red-900/30 rounded-xl flex items-center justify-center shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7 text-red-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-400 mb-1">
                Well, this is awkward
              </p>
              <h3 className="text-xl font-bold text-red-400 mb-2">
                Something went wrong
              </h3>
              <p className="text-sm text-slate-500">{error}</p>
            </div>
          </div>
        )}

        {result && !isLoading && (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 border ${
                  BIN_COLORS[result.bin]
                }`}
              >
                {BIN_ICONS[result.bin]}
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 mb-1">
                  {getConfidenceMessage(result.confidence)}
                </p>
                <h3 className="text-2xl font-bold text-slate-100 mb-1 capitalize">
                  {result.label}
                </h3>
                <p className="text-slate-400 font-medium">
                  Goes in:{" "}
                  <span className="font-bold text-slate-200">{result.bin}</span>
                </p>
              </div>
            </div>

            <div className="glass-strong rounded-xl p-4 border-l-4 border-emerald-500">
              <p className="text-sm text-slate-300 leading-relaxed">
                {getBinExplanation(result.bin, result.label)}
              </p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">AI Confidence</span>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${
                      result.confidence === "high"
                        ? "bg-green-500"
                        : result.confidence === "medium"
                        ? "bg-amber-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${result.score * 100}%` }}
                  />
                </div>
                <span className="font-bold text-slate-300 min-w-12">
                  {(result.score * 100).toFixed(0)}%
                </span>
              </div>
            </div>

            {result.confidence === "low" && (
              <div className="bg-amber-900/20 rounded-lg p-4 border border-amber-700/30">
                <p className="text-xs text-amber-400 leading-relaxed">
                  ⚠️ Low confidence. The AI isn't totally sure. When in doubt,
                  check your local waste guidelines or just ask someone.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(ResultCard);
