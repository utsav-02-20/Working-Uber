const CaptainModel = require("../models/captain.model");

// ============================
// Register New Captain
// ============================
module.exports.register = async ({
  fullname,
  email,
  password,
  vehicle,
}) => {
  // Validate required fields
  if (
    !fullname?.firstName ||
    !email ||
    !password ||
    !vehicle?.color ||
    !vehicle?.plate ||
    !vehicle?.capacity ||
    !vehicle?.vehicleType
  ) {
    throw new Error("Missing required fields");
  }

  // Check if email already exists
  const existingCaptain = await CaptainModel.findOne({ email });

  if (existingCaptain) {
    throw new Error("Email already in use");
  }

  // Check if vehicle plate already exists
  const normalizedPlate = vehicle.plate.trim().toUpperCase().replace(/\s+/g, "");
  const existingPlate = await CaptainModel.findOne({ "vehicle.plate": normalizedPlate });

  if (existingPlate) {
    throw new Error("Vehicle plate already registered");
  }

  // Create captain (captainSchema pre-save hook hashes password)
  const captain = await CaptainModel.create({
    fullname: {
      firstName: fullname.firstName.trim(),
      ...(fullname.lastName?.trim() ? { lastName: fullname.lastName.trim() } : {}),
    },
    email,
    password,
    vehicle: {
      color: vehicle.color.trim(),
      plate: normalizedPlate,
      capacity: vehicle.capacity,
      vehicleType: vehicle.vehicleType,
      ...(vehicle.vehicleModel?.trim()
        ? { vehicleModel: vehicle.vehicleModel.trim() }
        : {}),
    },
  });

  // Generate JWT
  const token = captain.generateAuthToken();

  return { captain, token };
};

// ============================
// Login Existing Captain
// ============================
module.exports.login = async (email, password) => {
  // Find captain and include hidden password
  const captain = await CaptainModel.findOne({ email }).select("+password");

  if (!captain) {
    throw new Error("Invalid email or password");
  }

  // Compare password
  const isMatch = await captain.comparePassword(password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  // Generate JWT
  const token = captain.generateAuthToken();

  return { captain, token };
};