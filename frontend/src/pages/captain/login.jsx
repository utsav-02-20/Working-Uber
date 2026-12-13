import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Mail, Lock, Eye, EyeOff, Truck, BadgeCheck } from "lucide-react";
import { useState } from "react";
import { validateEmail } from "../../validator";
import { loginCaptain } from "../../api/auth";

export default function CaptainLogin() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(validateEmail(value) || "");
    setSubmitError("");
  };
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordError(value ? "" : "Password is required");
    setSubmitError("");
  };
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
      await loginCaptain({ email: email.trim(), password });
      navigate("/captainhome");
    } catch (err) {
      setSubmitError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#111] relative overflow-hidden flex items-center">
      {/* Same minimal blur background - no image */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#f5f3ef] rounded-full blur-[80px]" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[50%] h-[50%] bg-[#e8efe8] rounded-full blur-[90px]" />
      </div>

      <div className="relative z-10 w-full max-w-[760px] ml-0 lg:ml-16 p-6">
        <Link to="/" className="inline-block text-[14px] font-semibold mb-8">
          ← Rolling Dreams
        </Link>

        <div className="rounded-[32px] border border-black/[0.08] bg-white overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] grid lg:grid-cols-[1.1fr_1.4fr]">
          <div className="bg-[#111] text-white p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-full bg-white text-black grid place-items-center">
                <Truck size={20} />
              </div>
              <h2 className="mt-6 text-[32px] font-semibold leading-[0.9] tracking-tight">
                Captain<br />Login
              </h2>
              <p className="mt-3 text-[13px] leading-[1.6] text-white/60 max-w-[20ch]">
                Drive clean routes in Bhagalpur. No garbage rides, only verified trips.
              </p>
              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-2 text-[11px] tracking-widest uppercase text-white/50">
                  <BadgeCheck size={14} /> Verified Captain • BR-10
                </div>
                <div className="h-px w-full bg-white/10" />
                <div className="flex gap-2">
                  <div className="h-1.5 w-8 rounded-full bg-white" />
                  <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
                </div>
              </div>
            </div>
            <p className="text-[11px] text-white/40 mt-10">Rolling Dreams • Captain Panel</p>
          </div>

          <div className="p-7 lg:p-8 bg-white">
            <p className="text-[11px] tracking-widest uppercase opacity-40">Enter your captain credentials</p>
            <form onSubmit={handleLogin}>
              <div className="mt-6 space-y-4">
                <div className="flex gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
                  <Mail size={16} className="mt-1 opacity-40" />
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">Email *</p>
                    <input type="email" value={email} onChange={handleEmailChange} placeholder="captain@email.com" className={`w-full bg-transparent outline-none text-[14px] font-medium mt-1 border-b pb-2 transition-colors placeholder:opacity-30 ${emailError ? "border-red-500" : "border-black/20 focus:border-black"}`} />
                    {emailError && <p className="text-[11px] text-red-500 mt-2">{emailError}</p>}
                  </div>
                </div>
                <div>
                  <div className="flex gap-3 rounded-2xl bg-[#faf8f5] border border-black/5 p-4">
                    <Lock size={16} className="mt-1 opacity-40" />
                    <div className="flex-1">
                      <p className="text-[10px] uppercase tracking-widest opacity-40 font-medium">Password *</p>
                      <input type={showPass ? "text" : "password"} value={password} onChange={handlePasswordChange} placeholder="••••••••••••" className={`w-full bg-transparent outline-none text-[14px] font-medium mt-1 border-b pb-2 transition-colors placeholder:opacity-30 ${passwordError ? "border-red-500" : "border-black/20 focus:border-black"}`} />
                      {passwordError && <p className="text-[11px] text-red-500 mt-2">{passwordError}</p>}
                    </div>
                    <button type="button" onClick={() => setShowPass(!showPass)}>
                      {showPass ? <EyeOff size={16} className="opacity-30 hover:opacity-60 transition" /> : <Eye size={16} className="opacity-30 hover:opacity-60 transition" />}
                    </button>
                  </div>
                  <div className="mt-2 flex justify-end">
                    <Link to="/captainforgotpassword" className="text-[11px] opacity-60 hover:opacity-100 underline">Forgot captain password?</Link>
                  </div>
                </div>
              </div>
              {submitError && (
                <p className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-600">
                  {submitError}
                </p>
              )}
              <button type="submit" disabled={loading} className="mt-8 w-full h-[52px] rounded-full bg-black text-white text-[14px] font-medium flex items-center justify-between px-6 hover:bg-zinc-900 transition disabled:opacity-60 cursor-pointer">
                {loading ? "Logging in..." : "Login as Captain"}
                <span className="h-8 w-8 rounded-full bg-white text-black grid place-items-center"><ArrowRight size={16} /></span>
              </button>
            </form>
            <div className="mt-6 text-center text-[12px]">
              <span className="opacity-60">New Captain? </span>
              <Link to="/captainsignup" className="font-medium underline">Register your car</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
