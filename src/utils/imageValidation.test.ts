import { describe, it, expect } from "vitest";
import { validateImageFile } from "./imageValidation";

describe("validateImageFile", () => {
  describe("File type validation", () => {
    it("should accept valid image types", () => {
      const jpegFile = new File([""], "test.jpg", { type: "image/jpeg" });
      expect(validateImageFile(jpegFile).isValid).toBe(true);

      const pngFile = new File([""], "test.png", { type: "image/png" });
      expect(validateImageFile(pngFile).isValid).toBe(true);

      const webpFile = new File([""], "test.webp", { type: "image/webp" });
      expect(validateImageFile(webpFile).isValid).toBe(true);
    });

    it("should reject non-image types", () => {
      const txtFile = new File([""], "test.txt", { type: "text/plain" });
      const result = validateImageFile(txtFile);
      expect(result.isValid).toBe(false);
      if (!result.isValid) {
        expect(result.message).toContain("Invalid file type");
      }
    });

    it("should reject unsupported image types", () => {
      const svgFile = new File([""], "test.svg", { type: "image/svg+xml" });
      const result = validateImageFile(svgFile);
      expect(result.isValid).toBe(false);
    });

    it("should handle case-insensitive MIME types", () => {
      const file = new File([""], "test.JPG", { type: "image/JPEG" });
      expect(validateImageFile(file).isValid).toBe(true);
    });
  });

  describe("File size validation", () => {
    it("should accept files under 5MB", () => {
      const smallFile = new File([new ArrayBuffer(1024 * 1024)], "small.jpg", {
        type: "image/jpeg",
      });
      expect(validateImageFile(smallFile).isValid).toBe(true);
    });

    it("should reject files over 5MB", () => {
      const largeFile = new File(
        [new ArrayBuffer(6 * 1024 * 1024)],
        "large.jpg",
        {
          type: "image/jpeg",
        }
      );
      const result = validateImageFile(largeFile);
      expect(result.isValid).toBe(false);
      if (!result.isValid) {
        expect(result.message).toContain("too large");
        expect(result.message).toContain("6.0MB");
      }
    });

    it("should accept files exactly at 5MB", () => {
      const exactFile = new File(
        [new ArrayBuffer(5 * 1024 * 1024)],
        "exact.jpg",
        {
          type: "image/jpeg",
        }
      );
      expect(validateImageFile(exactFile).isValid).toBe(true);
    });
  });
});