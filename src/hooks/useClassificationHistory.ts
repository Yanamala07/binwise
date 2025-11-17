import { useState, useEffect } from "react";
import type { ClassificationResult } from "../types/classification";

interface HistoryItem extends ClassificationResult {
  id: string;
  timestamp: number;
  imageUrl: string;
}

export function useClassificationHistory() {
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem("classification-history");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("classification-history", JSON.stringify(history));
  }, [history]);

  const addToHistory = (result: ClassificationResult, imageUrl: string) => {
    const item: HistoryItem = {
      ...result,
      id: `${Date.now()}-${Math.random()}`,
      timestamp: Date.now(),
      imageUrl,
    };
    setHistory((prev) => [item, ...prev].slice(0, 50));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const removeItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const getStats = () => {
    const total = history.length;
    const recycling = history.filter((h) => h.bin === "Recycling").length;
    const compost = history.filter((h) => h.bin === "Compost").length;
    const trash = history.filter((h) => h.bin === "Trash").length;

    return { total, recycling, compost, trash };
  };

  return { history, addToHistory, clearHistory, removeItem, getStats };
}
