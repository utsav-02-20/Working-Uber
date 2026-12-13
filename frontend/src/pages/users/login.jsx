import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { validateEmail } from "../../validator";
import { loginUser } from "../../api/auth";
import bgImage from "../../assets/login_bg_image_user.png";

export default function UserLogin() {
  const navigate = useNavigate();

  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  // Error State
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Email Validation
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(validateEmail(value) || "");
    setSubmitError("");
  };

  // Password Validation
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordError(value ? "" : "Password is required");
    setSubmitError("");
  };

  // Submit
  const handleLogin = async (e) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    const passErr = password ? null : "Password is required";

    setEmailError(emailErr || "");
    setPasswordError(passErr || "");
    setSubmitError("");

    if (emailErr || passErr) return;

    setLoading(true);
    try {
      await loginUser({ email: email.trim(), password });
      navigate("/userhome");
    } catch (err) {
      setSubmitError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="min-h-screen w-full bg-white/60 backdrop-blur-sm flex items-center justify-center p-6">
        {/* Background Blur */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#f5f3ef] rounded-full blur-[80px]" />
          <div className="absolute bottom-[-15%] left-[-10%] w-[50%] h-[50%] bg-[#e8efe8] rounded-full blur-[90px]" />
        </div>

        <div className="relative z-10 w-full max-w-[420px]">
          <Link to="/" className="inline-block text-[14px] font-semibold mb-8">
            ← Rolling Dreams
          </Link>

          <div className="rounded-[28px] border border-black/[0.08] bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
            <h1 className="text-[28px] font-semibold tracking-tight leading-[0.9]">
              Welcome back
            </h1>

            <p className="mt-2 text-[13px] opacity-60">
              Login to book clean rides in Bhagalpur.
            </p>

            {/* Form */}
            <form onSubmit={handleLogin}>
              <div className="mt-8 space-y-3">
              {/* Email */}
              <div className="flex gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
                <Mail size={16} className="mt-0.5 opacity-40" />

                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">
                    Email
                  </p>

                  <input
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="utsav@email.com"
                    className={`w-full bg-transparent outline-none text-[14px] font-medium mt-1 border-b pb-2 transition-colors ${
                      emailError
                        ? "border-red-500"
                        : "border-black/20 focus:border-black"
                    }`}
                  />

                  {emailError && (
                    <p className="text-red-500 text-xs mt-2">{emailError}</p>
                  )}
                </div>
              </div>

              {/* Password */}
              <div className="flex gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
                <Lock size={16} className="mt-0.5 opacity-40" />

                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">
                    Password
                  </p>

                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={handlePasswordChange}
                    placeholder="••••••••••••"
                    className={`w-full bg-transparent outline-none text-[14px] font-medium mt-1 border-b pb-2 transition-colors ${
                      passwordError
                        ? "border-red-500"
                        : "border-black/20 focus:border-black"
                    }`}
                  />

                  {passwordError && (
                    <p className="text-red-500 text-xs mt-2">
                      {passwordError}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? (
                    <EyeOff size={16} className="opacity-30 hover:opacity-60" />
                  ) : (
                    <Eye size={16} className="opacity-30 hover:opacity-60" />
                  )}
                </button>
              </div>
            </div>

              {submitError && (
                <p className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-600">
                  {submitError}
                </p>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-6 w-full h-[52px] rounded-full bg-black text-white text-[14px] font-medium tracking-wide flex items-center justify-between px-6 hover:bg-zinc-900 transition disabled:opacity-60 cursor-pointer"
              >
                {loading ? "Logging in..." : "Continue to login"}

                <span className="h-8 w-8 rounded-full bg-white text-black grid place-items-center">
                  <ArrowRight size={16} />
                </span>
              </button>
            </form>

            {/* Links */}
            <div className="mt-6 flex justify-between text-[12px]">
              <Link
                to="/userforgotpassword"
                className="opacity-60 hover:opacity-100"
              >
                Forgot password?
              </Link>

              <Link to="/usersignup" className="font-medium underline">
                Create account
              </Link>
            </div>

            <p className="mt-6 text-center text-[11px] opacity-40">
              Clean cars • No OTP spam • Bihar only
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}