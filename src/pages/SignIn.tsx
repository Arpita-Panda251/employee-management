
import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Circle,
  GraduationCap,
} from "lucide-react";

import Footer from "../components/layout/Footer";

function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [showPasswordRules, setShowPasswordRules] = useState(false);

  // Password Validation
  const passwordRules = useMemo(
    () => [
      {
        label: "At least 8 characters",
        valid: password.length >= 8,
      },
      {
        label: "One uppercase letter (A-Z)",
        valid: /[A-Z]/.test(password),
      },
      {
        label: "One lowercase letter (a-z)",
        valid: /[a-z]/.test(password),
      },
      {
        label: "One number (0-9)",
        valid: /[0-9]/.test(password),
      },
      {
        label: "One special character (!@#$%^&*)",
        valid: /[^A-Za-z0-9]/.test(password),
      },
    ],
    [password]
  );

  const isPasswordValid = passwordRules.every(
    (rule) => rule.valid
  );

  // Login Handler
  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!isPasswordValid) {
      setError("Please fulfill all password requirements.");
      return;
    }

    setError("");

    // Demonstration only. Connect real authentication API here.
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] flex flex-col">

      {/* Sign In Section */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10">

        <div className="w-full max-w-xl bg-white rounded-[28px] shadow-2xl shadow-slate-300/50 border border-slate-100 px-7 sm:px-12 lg:px-14 py-10 sm:py-12">

          {/* Logo */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200">
              <GraduationCap size={28} className="text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-[#172B4D]">
                Employee Hub
              </h1>
              <p className="text-xs text-slate-500">
                Management Portal
              </p>
            </div>
          </div>

          {/* Login Heading */}
          <div className="mb-9">

            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <LockKeyhole size={27} className="text-blue-600" />
            </div>

            <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
              Employee Portal
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#172B4D]">
              Welcome Back!
            </h2>

            <p className="mt-3 text-slate-500 leading-6">
              Sign in to your account to access your dashboard
              and manage your workspace.
            </p>

          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="name@company.com"
                  required
                  autoComplete="username"
                  className="w-full h-13 py-3.5 pl-12 pr-4 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onFocus={() => setShowPasswordRules(true)}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                    setShowPasswordRules(true);
                  }}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full h-13 py-3.5 pl-12 pr-12 rounded-xl border border-slate-200 bg-slate-50/50 text-sm text-slate-800 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {/* Password Requirements */}
              {showPasswordRules && (
                <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-4">

                  <p className="text-xs font-semibold text-slate-700 mb-3">
                    PASSWORD REQUIREMENTS
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3">

                    {passwordRules.map((rule) => (
                      <div
                        key={rule.label}
                        className={`flex items-center gap-2 text-xs ${
                          rule.valid
                            ? "text-green-600"
                            : "text-slate-500"
                        }`}
                      >
                        {rule.valid ? (
                          <CheckCircle2 size={15} />
                        ) : (
                          <Circle size={15} />
                        )}

                        {rule.label}
                      </div>
                    ))}

                  </div>
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={!email.trim() || !isPasswordValid}
              className="w-full h-13 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-100 hover:shadow-blue-200"
            >
              Sign In
              <ArrowRight size={19} />
            </button>

            {/* Signup Button */}
            <Link
              to="/signup"
              className="w-full h-13 rounded-xl border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-semibold flex items-center justify-center transition-all"
            >
              Create New Account
            </Link>

          </form>

          {/* Security Notice */}
          <div className="mt-8 flex items-start gap-3 rounded-xl bg-blue-50/70 border border-blue-100 p-4">

            <ShieldCheck
              size={20}
              className="text-blue-600 shrink-0 mt-0.5"
            />

            <div>
              <p className="text-sm font-semibold text-slate-700">
                Secure Employee Access
              </p>

              <p className="text-xs text-slate-500 mt-1 leading-5">
                This portal is intended for authorized employees.
                Please keep your login credentials confidential.
              </p>
            </div>

          </div>

          {/* Back to Home */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full text-center text-sm text-slate-400 hover:text-blue-600 mt-7 transition"
          >
            ← Back to Home
          </button>

        </div>
      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default SignIn;
