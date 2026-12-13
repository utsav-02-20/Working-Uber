const crypto = require("crypto");

/**
 * Generate a 15-minute password reset token and persist its SHA-256 hash on the account.
 */
async function createResetToken(Model, email) {
  const account = await Model.findOne({ email });
  if (!account) {
    return { found: false };
  }

  const resetToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(resetToken).digest("hex");

  account.resetPasswordToken = tokenHash;
  account.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
  await account.save({ validateBeforeSave: false });

  return { found: true, resetToken };
}

/**
 * Verify a reset token and update the account password.
 */
async function resetPasswordWithToken(Model, token, newPassword, { hashBeforeSave = false } = {}) {
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  const account = await Model.findOne({
    resetPasswordToken: tokenHash,
    resetPasswordExpires: { $gt: new Date() },
  }).select("+password +resetPasswordToken +resetPasswordExpires");

  if (!account) {
    throw new Error("Invalid or expired reset token");
  }

  account.password = hashBeforeSave
    ? await Model.hashPassword(newPassword)
    : newPassword;
  account.resetPasswordToken = undefined;
  account.resetPasswordExpires = undefined;
  await account.save();

  return account;
}

module.exports = {
  createResetToken,
  resetPasswordWithToken,
};
