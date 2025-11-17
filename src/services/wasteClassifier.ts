import { HfInference } from "@huggingface/inference";
import { mapLabelToBin } from "../utils/labelMapping";
import type {
  ClassificationResult,
  ClassificationError,
} from "../types/classification";

const HF_TOKEN = import.meta.env.VITE_HF_TOKEN;
const MODEL_ID = "google/vit-base-patch16-224";
const MAX_RETRIES = 2;
const RETRY_DELAY = 1000;

if (!HF_TOKEN) {
  console.warn("VITE_HF_TOKEN is not set. Classification will fail.");
}

const client = new HfInference(HF_TOKEN);

async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function classifyWasteImage(
  imageFile: File,
  retryCount = 0
): Promise<ClassificationResult> {
  try {
    const blob = new Blob([await imageFile.arrayBuffer()], {
      type: imageFile.type,
    });

    const predictions = await client.imageClassification({
      data: blob,
      model: MODEL_ID,
    });

    if (!predictions || predictions.length === 0) {
      throw new Error("No predictions returned from the model");
    }

    const sortedPredictions = [...predictions].sort(
      (a, b) => b.score - a.score
    );
    const topPrediction = sortedPredictions[0];

    const bin = mapLabelToBin(topPrediction.label);
    const confidence = getConfidenceLevel(topPrediction.score);

    return {
      label: topPrediction.label,
      score: topPrediction.score,
      bin,
      confidence,
      allPredictions: sortedPredictions.slice(0, 5),
    };
  } catch (error) {
    if (retryCount < MAX_RETRIES && isRetryableError(error)) {
      console.warn(`Retry attempt ${retryCount + 1}/${MAX_RETRIES}`);
      await delay(RETRY_DELAY * (retryCount + 1));
      return classifyWasteImage(imageFile, retryCount + 1);
    }

    const classificationError: ClassificationError = {
      message: getErrorMessage(error),
      code: getErrorCode(error),
    };
    throw classificationError;
  }
}

function getConfidenceLevel(score: number): "high" | "medium" | "low" {
  if (score >= 0.75) return "high";
  if (score >= 0.5) return "medium";
  return "low";
}

function isRetryableError(error: unknown): boolean {
  const errorMessage =
    error instanceof Error ? error.message.toLowerCase() : "";
  return (
    errorMessage.includes("network") ||
    errorMessage.includes("timeout") ||
    errorMessage.includes("503") ||
    errorMessage.includes("429")
  );
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    if (error.message.includes("401") || error.message.includes("403")) {
      return "Invalid API token. Please check your VITE_HF_TOKEN in .env file.";
    }
    if (error.message.includes("429")) {
      return "Rate limit exceeded. Please try again in a few minutes.";
    }
    if (error.message.includes("model")) {
      return "Model unavailable. Please try again later.";
    }
    return error.message;
  }
  return "Failed to classify image. Please try again.";
}

function getErrorCode(error: unknown): string | undefined {
  if (error && typeof error === "object" && "code" in error) {
    const maybe = (error as { code?: unknown }).code;
    if (typeof maybe === "number" || typeof maybe === "string")
      return String(maybe);
  }
  return undefined;
}
