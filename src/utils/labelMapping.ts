import type { BinType } from "../types/classification";

const RECYCLING_KEYWORDS = [
  "bottle",
  "can",
  "jar",
  "cardboard",
  "carton",
  "paper",
  "newspaper",
  "magazine",
  "plastic bag",
  "aluminum",
  "metal",
  "steel",
  "tin",
  "glass",
  "milk",
  "soda",
  "beverage",
];

const COMPOST_KEYWORDS = [
  "banana",
  "apple",
  "orange",
  "fruit",
  "vegetable",
  "food",
  "lettuce",
  "carrot",
  "corn",
  "peel",
  "organic",
  "plant",
  "leaf",
  "flower",
  "egg",
  "coffee",
  "tea bag",
];

const TRASH_KEYWORDS = [
  "trash",
  "garbage",
  "waste",
  "chip bag",
  "wrapper",
  "styrofoam",
  "straw",
  "utensil",
  "diaper",
  "cigarette",
  "tissue",
  "napkin",
  "plastic wrapper",
  "candy wrapper",
];

export function mapLabelToBin(label: string): BinType {
  const lowerLabel = label.toLowerCase();

  if (TRASH_KEYWORDS.some((keyword) => lowerLabel.includes(keyword))) {
    return "Trash";
  }

  if (COMPOST_KEYWORDS.some((keyword) => lowerLabel.includes(keyword))) {
    return "Compost";
  }

  if (RECYCLING_KEYWORDS.some((keyword) => lowerLabel.includes(keyword))) {
    return "Recycling";
  }
  return "Trash";
}
export function getBinExplanation(bin: BinType, label: string): string {
  switch (bin) {
    case "Recycling":
      return `This item appears to be recyclable (${label}). Clean and place in your recycling bin.`;
    case "Compost":
      return `This looks like organic waste (${label}). Add it to your compost bin or green waste.`;
    case "Trash":
      return `This item (${label}) should go in the trash bin. It's not suitable for recycling or composting.`;
  }
}
