import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Palette,
  Car,
  Hash,
  Users,
} from "lucide-react";
import { useState } from "react";

import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateNumberPlate,
  validateCapacity,
} from "../../validator";
import { registerCaptain } from "../../api/auth";

export default function CaptainSignup() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  // Personal Details
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  // Password
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Vehicle Details
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");
  const [vehicleType, setVehicleType] = useState("");

  // Validation Errors
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [colorError, setColorError] = useState("");
  const [modelError, setModelError] = useState("");
  const [plateError, setPlateError] = useState("");
  const [capacityError, setCapacityError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const validateFirstName = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "First name is required";
    if (trimmed.length < 3) return "First name must be at least 3 characters";
    return null;
  };

  const validateLastName = (value) => {
    const trimmed = value.trim();
    if (trimmed && trimmed.length < 3) {
      return "Last name must be at least 3 characters";
    }
    return null;
  };

  const validateColor = (value) =>
    value.trim() ? null : "Vehicle color is required";

  const validateModel = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Vehicle model is required";
    if (trimmed.length < 3) return "Vehicle model must be at least 3 characters";
    return null;
  };

  // Email Validation
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(validateEmail(value) || "");
  };

  // Password Validation
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordError(validatePassword(value) || "");

    if (confirmPassword) {
      setConfirmPasswordError(
        validateConfirmPassword(value, confirmPassword) || ""
      );
    }
  };

  // Confirm Password Validation
  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);
    setConfirmPasswordError(
      validateConfirmPassword(password, value) || ""
    );
  };

  // Number Plate Validation
  const handlePlateChange = (e) => {
    const value = e.target.value.toUpperCase();
    setVehiclePlate(value);
    setPlateError(validateNumberPlate(value) || "");
  };

  // Capacity Validation
  const handleCapacityChange = (e) => {
    const value = e.target.value;
    setVehicleCapacity(value);
    setCapacityError(validateCapacity(vehicleType, value) || "");
  };

  // Vehicle Type Validation
  const handleVehicleTypeChange = (e) => {
    const value = e.target.value;
    setVehicleType(value);

    if (vehicleCapacity) {
      setCapacityError(validateCapacity(value, vehicleCapacity) || "");
    }
  };

  // Submit
  const handleSignup = async (e) => {
    e.preventDefault();
    const firstErr = validateFirstName(firstName);
    const lastErr = validateLastName(lastName);
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    const confirmErr = validateConfirmPassword(password, confirmPassword);
    const colErr = validateColor(vehicleColor);
    const modErr = validateModel(vehicleModel);
    const plateErr = validateNumberPlate(vehiclePlate);
    const capacityErr = validateCapacity(vehicleType, vehicleCapacity);

    setFirstNameError(firstErr || "");
    setLastNameError(lastErr || "");
    setEmailError(emailErr || "");
    setPasswordError(passwordErr || "");
    setConfirmPasswordError(confirmErr || "");
    setColorError(colErr || "");
    setModelError(modErr || "");
    setPlateError(plateErr || "");
    setCapacityError(capacityErr || "");
    setSubmitError("");

    if (
      firstErr ||
      lastErr ||
      emailErr ||
      passwordErr ||
      confirmErr ||
      colErr ||
      modErr ||
      plateErr ||
      capacityErr
    )
      return;

    const captainData = {
      fullname: {
        firstName: firstName.trim(),
        ...(lastName.trim() ? { lastName: lastName.trim() } : {}),
      },
      email: email.trim(),
      password,
      vehicle: {
        color: vehicleColor.trim(),
        plate: vehiclePlate.trim().toUpperCase().replace(/\s+/g, ""),
        capacity: Number(vehicleCapacity),
        vehicleType,
        vehicleModel: vehicleModel.trim(),
      },
    };

    setLoading(true);
    try {
      await registerCaptain(captainData);
      navigate("/captainhome");
    } catch (err) {
      setSubmitError(err.message || "Failed to register captain");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#111] relative overflow-hidden flex items-center justify-center p-6">
      {/* Background Blur */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#f5f3ef] rounded-full blur-[80px]" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[50%] h-[50%] bg-[#e8efe8] rounded-full blur-[90px]" />
      </div>

      <div className="relative z-10 w-full max-w-[460px]">
        <Link to="/" className="inline-block text-[14px] font-semibold mb-8">
          ← Rolling Dreams
        </Link>

        <div className="rounded-[28px] border border-black/10 bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          <h1 className="text-[28px] font-semibold">
            Captain Registration
          </h1>

          <p className="mt-2 text-[13px] opacity-60">
            Register your vehicle and start accepting rides.
          </p>

          <form onSubmit={handleSignup} noValidate>
            <div className="mt-8 space-y-4">
              {/* Name */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex gap-3 rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
                  <User size={16} className="opacity-40 mt-1" />
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest opacity-40">
                      First Name *
                    </p>
                    <input
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        setFirstNameError(validateFirstName(e.target.value) || "");
                        setSubmitError("");
                      }}
                      placeholder="Utsav"
                      className={`w-full bg-transparent outline-none mt-1 text-[14px] border-b pb-1 ${
                        firstNameError ? "border-red-500" : "border-transparent"
                      }`}
                    />
                    {firstNameError && (
                      <p className="text-xs text-red-500 mt-1">{firstNameError}</p>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
                  <p className="text-[10px] uppercase tracking-widest opacity-40">
                    Last Name
                  </p>
                  <input
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      setLastNameError(validateLastName(e.target.value) || "");
                      setSubmitError("");
                    }}
                    placeholder="Kumar"
                    className={`w-full bg-transparent outline-none mt-1 text-[14px] border-b pb-1 ${
                      lastNameError ? "border-red-500" : "border-transparent"
                    }`}
                  />
                  {lastNameError && (
                    <p className="text-xs text-red-500 mt-1">{lastNameError}</p>
                  )}
                </div>
              </div>

            {/* Email */}
            <div className="flex gap-3 rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
              <Mail size={16} className="opacity-40 mt-1" />

              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-widest opacity-40">
                  Email *
                </p>

                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="captain@email.com"
                  className={`w-full bg-transparent outline-none mt-1 border-b pb-2 ${
                    emailError
                      ? "border-red-500"
                      : "border-black/20 focus:border-black"
                  }`}
                />

                {emailError && (
                  <p className="text-xs text-red-500 mt-2">{emailError}</p>
                )}
              </div>
            </div>

            {/* Password */}
            <div className="flex gap-3 rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
              <Lock size={16} className="opacity-40 mt-1" />

              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-widest opacity-40">
                  Password *
                </p>

                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={handlePasswordChange}
                  placeholder="Minimum 12 characters"
                  className={`w-full bg-transparent outline-none mt-1 border-b pb-2 ${
                    passwordError
                      ? "border-red-500"
                      : "border-black/20 focus:border-black"
                  }`}
                />

                {passwordError && (
                  <p className="text-xs text-red-500 mt-2">
                    {passwordError}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="flex gap-3 rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
              <Lock size={16} className="opacity-40 mt-1" />

              <div className="flex-1">
                <p className="text-[10px] uppercase tracking-widest opacity-40">
                  Confirm Password *
                </p>

                <input
                  type={showPass ? "text" : "password"}
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  placeholder="Re-enter password"
                  className={`w-full bg-transparent outline-none mt-1 border-b pb-2 ${
                    confirmPasswordError
                      ? "border-red-500"
                      : "border-black/20 focus:border-black"
                  }`}
                />

                {confirmPasswordError && (
                  <p className="text-xs text-red-500 mt-2">
                    {confirmPasswordError}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <p className="text-[11px] opacity-40 px-1">
              Minimum 12 characters • 1 uppercase • 1 lowercase • 1 number • 1 special character.
            </p>

            <div className="border-t pt-4">
              <p className="text-[12px] font-semibold uppercase tracking-wider opacity-50 mb-4">
                Vehicle Details
              </p>

              <div className="space-y-3">
                {/* Color */}
                <div className="flex gap-3 rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
                  <Palette size={16} className="opacity-40 mt-1" />

                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest opacity-40">
                      Vehicle Color *
                    </p>

                    <input
                      value={vehicleColor}
                      onChange={(e) => {
                        setVehicleColor(e.target.value);
                        setColorError(validateColor(e.target.value) || "");
                        setSubmitError("");
                      }}
                      placeholder="White"
                      className={`w-full bg-transparent outline-none mt-1 text-[14px] border-b pb-1 ${
                        colorError ? "border-red-500" : "border-transparent"
                      }`}
                    />
                    {colorError && (
                      <p className="text-xs text-red-500 mt-1">{colorError}</p>
                    )}
                  </div>
                </div>

                {/* Model */}
                <div className="flex gap-3 rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
                  <Car size={16} className="opacity-40 mt-1" />

                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest opacity-40">
                      Vehicle Model *
                    </p>

                    <input
                      value={vehicleModel}
                      onChange={(e) => {
                        setVehicleModel(e.target.value);
                        setModelError(validateModel(e.target.value) || "");
                        setSubmitError("");
                      }}
                      placeholder="Hyundai i20"
                      className={`w-full bg-transparent outline-none mt-1 text-[14px] border-b pb-1 ${
                        modelError ? "border-red-500" : "border-transparent"
                      }`}
                    />
                    {modelError && (
                      <p className="text-xs text-red-500 mt-1">{modelError}</p>
                    )}
                  </div>
                </div>

                {/* Plate */}
                <div className="flex gap-3 rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
                  <Hash size={16} className="opacity-40 mt-1" />

                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest opacity-40">
                      Number Plate *
                    </p>

                    <input
                      value={vehiclePlate}
                      onChange={handlePlateChange}
                      placeholder="BR07AO1234 / BH23AB1234"
                      className={`w-full bg-transparent outline-none mt-1 border-b pb-2 ${
                        plateError
                          ? "border-red-500"
                          : "border-black/20 focus:border-black"
                      }`}
                    />

                    {plateError && (
                      <p className="text-xs text-red-500 mt-2">
                        {plateError}
                      </p>
                    )}
                  </div>
                </div>

                {/* Capacity */}
                <div className="flex gap-3 rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
                  <Users size={16} className="opacity-40 mt-1" />

                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest opacity-40">
                      Capacity *
                    </p>

                    <input
                      type="number"
                      min="1"
                      value={vehicleCapacity}
                      onChange={handleCapacityChange}
                      placeholder="4"
                      className={`w-full bg-transparent outline-none mt-1 border-b pb-2 ${
                        capacityError
                          ? "border-red-500"
                          : "border-black/20 focus:border-black"
                      }`}
                    />

                    {capacityError && (
                      <p className="text-xs text-red-500 mt-2">
                        {capacityError}
                      </p>
                    )}
                  </div>
                </div>

                {/* Vehicle Type */}
                <div className="rounded-2xl bg-[#faf8f5] p-4 border border-black/5">
                  <p className="text-[10px] uppercase tracking-widest opacity-40">
                    Vehicle Type *
                  </p>

                  <select
                    value={vehicleType}
                    onChange={handleVehicleTypeChange}
                    className="w-full bg-transparent outline-none mt-2 text-[14px]"
                  >
                    <option value="">Select Vehicle Type</option>

                    <option value="bike">Bike</option>
                    <option value="auto">Auto</option>
                    <option value="car">Car</option>

                    <option value="mini_bus">Mini Bus (8–18)</option>
                    <option value="traveller">Traveller (9–26)</option>
                    <option value="coach">Coach Bus (27–40)</option>
                    <option value="large_bus">Large Bus (41–60)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

            {submitError && (
              <p className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-600">
                {submitError}
              </p>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-7 w-full h-[52px] rounded-full bg-black text-white text-[14px] font-medium flex items-center justify-between px-6 hover:bg-zinc-900 transition disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Registering..." : "Register as Captain"}

              <span className="h-8 w-8 rounded-full bg-white text-black grid place-items-center">
                <ArrowRight size={16} />
              </span>
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center text-[12px]">
            <span className="opacity-60">Already a captain? </span>

            <Link to="/captainlogin" className="font-medium underline">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}