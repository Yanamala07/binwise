export type BinType = "Recycling" | "Compost" | "Trash";

export interface ClassificationResult {
  label: string;
  score: number;
  bin: BinType;
  confidence: "high" | "medium" | "low";
  allPredictions: Array<{ label: string; score: number }>;
}

export interface ClassificationError {
  message: string;
  code?: string;
}