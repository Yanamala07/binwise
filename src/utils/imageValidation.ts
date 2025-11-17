export interface ValidationError {
  isValid: false;
  message: string;
}

export interface ValidationSuccess {
  isValid: true;
}

export type ValidationResult = ValidationSuccess | ValidationError;

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/heic",
];

export function validateImageFile(file: File): ValidationResult {
  if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
    return {
      isValid: false,
      message: `Invalid file type. Please upload a JPEG, PNG, or WebP image.`,
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    return {
      isValid: false,
      message: `File too large (${sizeMB}MB). Maximum size is 5MB.`,
    };
  }

  return { isValid: true };
}
