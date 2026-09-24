// src/validator/capacity.ts

// Passenger capacity rules for each vehicle category.
const VEHICLE_CAPACITY = {
  bike: { min: 1, max: 2, label: "Bike" },
  auto: { min: 3, max: 4, label: "Auto" },
  car: { min: 4, max: 7, label: "Car" },

  mini_bus: { min: 8, max: 18, label: "Mini Bus" },
  traveller: { min: 9, max: 26, label: "Traveller" },
  coach: { min: 27, max: 40, label: "Coach Bus" },
  large_bus: { min: 41, max: 60, label: "Large Bus" },
} as const;

export type VehicleType = keyof typeof VEHICLE_CAPACITY;

export function validateCapacity(
  vehicleType: string,
  capacity: number | string
): string | null {
  if (!vehicleType) return "Vehicle type is required";

  const seats = Number(capacity);

  if (!capacity || Number.isNaN(seats)) {
    return "Passenger capacity is required";
  }

  const rule = VEHICLE_CAPACITY[vehicleType as VehicleType];

  if (!rule) return "Invalid vehicle type";

  if (seats < rule.min || seats > rule.max) {
    return `${rule.label} capacity must be between ${rule.min} and ${rule.max} passengers`;
  }

  return null;
}