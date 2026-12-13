// controllers/user.controller.js

const userService = require("../services/user.service.js");
const { validationResult } = require("express-validator");
const BlacklistToken = require("../models/blacklist.model");
const UserModel = require("../models/user.model");
const {
  createResetToken,
  resetPasswordWithToken,
} = require("../services/passwordReset.service");

// ============================
// Register User Controller
// ============================
module.exports.register = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { fullname, email, password } = req.body;

    const { user, token } = await userService.register({
      fullname,
      email,
      password,
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: req.secure || req.headers["x-forwarded-proto"] === "https",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000 * 7,
    });

    return res.status(201).json({
      message: "User registered successfully",
      token,
      user,
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// ============================
// Login User Controller
// ============================
module.exports.loginUser = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, password } = req.body;

    const { user, token } = await userService.login(email, password);

    // Save JWT in cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: req.secure || req.headers["x-forwarded-proto"] === "https",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000 * 7, // 7 days
    });

    // return user data and token in response
    return res.status(200).json({
      message: "Login successful",
      token,
      user,
    });
  } catch (error) {
    return res.status(401).json({ error: error.message });
  }
};

// ============================
// Get User Profile Controller
// GET /users/profile
// ============================
module.exports.getProfile = async (req, res) => {
  try {
    // req.user comes from auth.middleware.js
    return res.status(200).json({
      message: "User profile retrieved successfully",
      user: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// ============================
// Forgot Password Controller
// POST /users/forgot-password
// ============================
module.exports.forgotPassword = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email } = req.body;
    const result = await createResetToken(UserModel, email);

    return res.status(200).json({
      message:
        "If an account with that email exists, a password reset link has been sent.",
      ...(process.env.NODE_ENV !== "production" && result.found
        ? { resetToken: result.resetToken }
        : {}),
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// ============================
// Reset Password Controller
// POST /users/reset-password
// ============================
module.exports.resetPassword = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { token, password } = req.body;
    await resetPasswordWithToken(UserModel, token, password, {
      hashBeforeSave: true,
    });

    return res.status(200).json({
      message: "Password reset successful",
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// ============================
// Logout User Controller
// POST /users/logout
// ============================
module.exports.logoutUser = async (req, res) => {
  try {
    const token =
      req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");

    if (token) {
      await BlacklistToken.create({ token });
    }

    res.clearCookie("token");

    return res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};

// ============================
// Forgot Password Controller
// POST /users/forgot-password
// ============================
module.exports.forgotPassword = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email } = req.body;
    const result = await createResetToken(UserModel, email);

    return res.status(200).json({
      message:
        "If an account with that email exists, a password reset link has been sent.",
      ...(process.env.NODE_ENV !== "production" && result.found
        ? { resetToken: result.resetToken }
        : {}),
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// ============================
// Reset Password Controller
// POST /users/reset-password
// ============================
module.exports.resetPassword = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { token, password } = req.body;
    await resetPasswordWithToken(UserModel, token, password, {
      hashBeforeSave: true,
    });

    return res.status(200).json({
      message: "Password reset successful",
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};
