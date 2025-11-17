import { memo } from "react";
import type { ClassificationResult } from "../types/classification";

interface HistoryItem extends ClassificationResult {
  id: string;
  timestamp: number;
  imageUrl: string;
}

interface HistoryProps {
  history: HistoryItem[];
  onClear: () => void;
  onRemove: (id: string) => void;
  onViewItem: (item: HistoryItem) => void;
}

function History({ history, onClear, onRemove, onViewItem }: HistoryProps) {
  if (history.length === 0) return null;

  const getBinColor = (bin: string) => {
    switch (bin) {
      case "Recycling":
        return "text-blue-400 bg-blue-900/30";
      case "Compost":
        return "text-green-400 bg-green-900/30";
      case "Trash":
        return "text-slate-400 bg-slate-800";
      default:
        return "text-slate-400";
    }
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-100">Recent Scans</h2>
        <button
          onClick={onClear}
          className="text-sm text-slate-400 hover:text-red-400 transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer group"
            onClick={() => onViewItem(item)}
          >
            <img
              src={item.imageUrl}
              alt={item.label}
              className="w-16 h-16 rounded object-cover"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-slate-200 capitalize truncate">
                {item.label}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`text-xs px-2 py-0.5 rounded ${getBinColor(
                    item.bin
                  )}`}
                >
                  {item.bin}
                </span>
                <span className="text-xs text-slate-500">
                  {formatTime(item.timestamp)}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">
                {(item.score * 100).toFixed(0)}%
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(item.id);
                }}
                className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 transition-all"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(History);