// src/validator/numberPlate.ts

// Supports:
// 1. Traditional Indian plates: BR07AO1234, DL01AB1234, MH12DE1433
// 2. Bharat Series (BH): 22BH1234AA, 24BH9876ZX

export function validateNumberPlate(plate: string): string | null {
  const value = plate.trim().toUpperCase().replace(/\s+/g, "");

  if (!value) {
    return "Vehicle number plate is required";
  }

  // Traditional Indian Registration
  const traditionalRegex = /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/;

  // Bharat Series (BH) Registration
  const bharatRegex = /^[0-9]{2}BH[0-9]{4}[A-Z]{2}$/;

  if (traditionalRegex.test(value) || bharatRegex.test(value)) {
    return null;
  }

  return "Enter a valid vehicle number plate (e.g. BR07AO1234 or 22BH1234AA)";
}