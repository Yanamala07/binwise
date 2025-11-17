import { describe, it, expect } from "vitest";
import { mapLabelToBin, getBinExplanation } from "./labelMapping";

describe("mapLabelToBin", () => {
  describe("Recycling items", () => {
    it("should map bottle to Recycling", () => {
      expect(mapLabelToBin("water bottle")).toBe("Recycling");
      expect(mapLabelToBin("plastic bottle")).toBe("Recycling");
      expect(mapLabelToBin("glass bottle")).toBe("Recycling");
    });

    it("should map cans to Recycling", () => {
      expect(mapLabelToBin("soda can")).toBe("Recycling");
      expect(mapLabelToBin("aluminum can")).toBe("Recycling");
      expect(mapLabelToBin("tin can")).toBe("Recycling");
    });

    it("should map paper products to Recycling", () => {
      expect(mapLabelToBin("newspaper")).toBe("Recycling");
      expect(mapLabelToBin("cardboard box")).toBe("Recycling");
      expect(mapLabelToBin("magazine")).toBe("Recycling");
    });

    it("should be case-insensitive", () => {
      expect(mapLabelToBin("WATER BOTTLE")).toBe("Recycling");
      expect(mapLabelToBin("Water Bottle")).toBe("Recycling");
    });
  });

  describe("Compost items", () => {
    it("should map fruits to Compost", () => {
      expect(mapLabelToBin("banana")).toBe("Compost");
      expect(mapLabelToBin("apple core")).toBe("Compost");
      expect(mapLabelToBin("orange peel")).toBe("Compost");
    });

    it("should map vegetables to Compost", () => {
      expect(mapLabelToBin("lettuce")).toBe("Compost");
      expect(mapLabelToBin("carrot scraps")).toBe("Compost");
      expect(mapLabelToBin("corn husk")).toBe("Compost");
    });

    it("should map organic waste to Compost", () => {
      expect(mapLabelToBin("coffee grounds")).toBe("Compost");
      expect(mapLabelToBin("egg shells")).toBe("Compost");
      expect(mapLabelToBin("plant leaves")).toBe("Compost");
    });
  });

  describe("Trash items", () => {
    it("should map non-recyclable items to Trash", () => {
      expect(mapLabelToBin("chip bag")).toBe("Trash");
      expect(mapLabelToBin("styrofoam container")).toBe("Trash");
      expect(mapLabelToBin("plastic straw")).toBe("Trash");
    });

    it("should default unknown items to Trash", () => {
      expect(mapLabelToBin("unknown item")).toBe("Trash");
      expect(mapLabelToBin("random object")).toBe("Trash");
      expect(mapLabelToBin("laptop computer")).toBe("Trash");
    });

    it("should map explicit trash keywords", () => {
      expect(mapLabelToBin("garbage bag")).toBe("Trash");
      expect(mapLabelToBin("waste wrapper")).toBe("Trash");
    });
  });
});

describe("getBinExplanation", () => {
  it("should provide explanation for Recycling bin", () => {
    const explanation = getBinExplanation("Recycling", "water bottle");
    expect(explanation).toContain("recyclable");
    expect(explanation).toContain("water bottle");
    expect(explanation).toContain("recycling bin");
  });

  it("should provide explanation for Compost bin", () => {
    const explanation = getBinExplanation("Compost", "banana peel");
    expect(explanation).toContain("organic");
    expect(explanation).toContain("banana peel");
    expect(explanation).toContain("compost");
  });

  it("should provide explanation for Trash bin", () => {
    const explanation = getBinExplanation("Trash", "chip bag");
    expect(explanation).toContain("trash");
    expect(explanation).toContain("chip bag");
    expect(explanation).toContain("not suitable");
  });
});