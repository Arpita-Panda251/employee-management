
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  GraduationCap,
  User,
  Mail,
  Lock,
  IdCard,
  ArrowLeft,
  ArrowRight,
  Users,
  ChartNoAxesCombined,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { addEmployee } from "../utils/employeeStorage";

interface SignUpFormData {
  fullName: string;
  email: string;
  employeeId: string;
  password: string;
  confirmPassword: string;
}

function SignUp() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<SignUpFormData>({
    fullName: "",
    email: "",
    employeeId: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = addEmployee({
      employeeId: formData.employeeId.trim(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      status: "Active",
      createdAt: new Date().toISOString(),
      source: "signup",
    });

    if (!result.success) {
      setError(result.message || "Registration failed.");
      return;
    }

    alert("Registration successful! Your employee record has been created.");

    navigate("/signin");
  };

  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      placeholder: "Enter your full name",
      icon: User,
      type: "text",
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "Enter your email",
      icon: Mail,
      type: "email",
      autoComplete: "email",
    },
    {
      name: "employeeId",
      label: "Employee ID",
      placeholder: "Enter employee ID",
      icon: IdCard,
      type: "text",
      autoComplete: "username",
    },
    {
      name: "password",
      label: "Password",
      placeholder: "Create password",
      icon: Lock,
      type: "password",
      autoComplete: "new-password",
    },
    {
      name: "confirmPassword",
      label: "Confirm Password",
      placeholder: "Confirm password",
      icon: Lock,
      type: "password",
      autoComplete: "new-password",
    },
  ] as const;

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#F4F7FC] flex items-center justify-center p-3 sm:p-5">

      {/* Main Container */}
      <div className="relative w-full max-w-7xl min-h-[620px] lg:min-h-0 lg:h-full lg:max-h-[850px] bg-white rounded-2xl sm:rounded-[28px] overflow-hidden shadow-2xl shadow-slate-300/50 grid grid-cols-1 lg:grid-cols-2">

        {/* LEFT SIDE - BRANDING */}
        <section className="relative bg-[#10264A] text-white flex flex-col justify-between p-7 sm:p-10 lg:p-12 overflow-hidden">

          {/* Background Decorations */}
          <div className="absolute -top-28 -left-20 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

          <div className="absolute right-0 top-0 opacity-[0.08] pointer-events-none">
            <svg width="300" height="300" viewBox="0 0 340 340" fill="none">
              <circle cx="170" cy="170" r="125" stroke="white" strokeWidth="1.5" />
              <circle cx="170" cy="170" r="90" stroke="white" strokeWidth="1.5" />
              <circle cx="170" cy="170" r="55" stroke="white" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">

            <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
              <GraduationCap size={29} className="text-white" />
            </div>

            <div>
              <h1 className="!text-white text-xl font-bold tracking-wide">
                Employee Hub
              </h1>
              <p className="text-xs text-blue-200">
                Management Portal
              </p>
            </div>

          </div>

          {/* Welcome Content */}
          <div className="relative z-10 my-8 lg:my-0">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-xs sm:text-sm text-blue-100 mb-6">
              <Sparkles size={15} />
              Join our growing community
            </div>

            <h2 className="!text-white text-4xl sm:text-5xl xl:text-[54px] font-bold leading-[1.12] tracking-tight">
              Join Our
              <span className="block !text-[#75C8FF]">
                Team.
              </span>
              Grow
              <span className="block !text-white">
                Together.
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base leading-7 text-blue-100/80 max-w-md">
              Create your account and become part of a smarter,
              more connected workplace. Manage your information
              and explore opportunities for growth.
            </p>

            {/* Features */}
            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Users size={20} className="text-[#75C8FF]" />
                </div>

                <div>
                  <h3 className="!text-white text-sm font-semibold">
                    Employee Management
                  </h3>
                  <p className="text-xs text-blue-200/70">
                    Everything in one place.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <ChartNoAxesCombined size={20} className="text-[#75C8FF]" />
                </div>

                <div>
                  <h3 className="!text-white text-sm font-semibold">
                    Smart Workforce
                  </h3>
                  <p className="text-xs text-blue-200/70">
                    Better organization and insights.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <GraduationCap size={20} className="text-[#75C8FF]" />
                </div>

                <div>
                  <h3 className="!text-white text-sm font-semibold">
                    Learning & Development
                  </h3>
                  <p className="text-xs text-blue-200/70">
                    Learn, improve and grow.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Notice */}
          <div className="relative z-10 flex items-center gap-2 border-t border-white/15 pt-5">
            <ShieldCheck size={17} className="text-blue-300" />
            <p className="text-xs text-blue-200/70">
              Your workplace, your growth, your future.
            </p>
          </div>

        </section>

        {/* RIGHT SIDE - SIGNUP FORM */}
        <section className="bg-white flex items-center justify-center px-5 py-8 sm:px-10 lg:px-12 xl:px-16">

          <div className="w-full max-w-md">

            {/* Form Heading */}
            <div className="mb-6">

              <div className="w-12 h-12 rounded-xl bg-[#10264A] flex items-center justify-center shadow-lg shadow-blue-900/15 mb-4">
                <GraduationCap size={26} className="text-white" />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600 mb-2">
                Get Started
              </p>

              <h2 className="!text-[#10264A] text-2xl sm:text-3xl font-bold">
                Create Your Account
              </h2>

              <p className="text-sm text-slate-500 mt-2">
                Fill in your details to join Employee Hub.
              </p>

            </div>

            {/* Signup Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5">

              {fields.map((field) => {
                const Icon = field.icon;

                return (
                  <div key={field.name}>

                    <label
                      htmlFor={field.name}
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      {field.label}
                    </label>

                    <div className="relative">

                      <Icon
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      />

                      <input
                        id={field.name}
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        autoComplete={field.autoComplete}
                        required
                        className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200"
                      />

                    </div>
                  </div>
                );
              })}

              {/* Error Message */}
              {error && (
                <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-100 px-3 py-2.5">
                  <span className="text-red-500 text-sm">!</span>
                  <p className="text-sm text-red-600">
                    {error}
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#10264A] hover:bg-blue-900 text-white py-3 rounded-xl font-semibold text-sm transition-all duration-200 shadow-lg shadow-blue-900/15 hover:shadow-xl hover:-translate-y-0.5"
              >
                Create Account
                <ArrowRight size={18} />
              </button>

            </form>

            {/* Sign In Link */}
            <div className="text-center mt-6">

              <p className="text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/signin"
                  className="text-blue-700 font-bold hover:text-blue-900 hover:underline"
                >
                  Sign In
                </Link>
              </p>

            </div>

            {/* Back to Home */}
            <div className="border-t border-slate-100 mt-5 pt-4">

              <Link
                to="/"
                className="flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-blue-700 transition"
              >
                <ArrowLeft size={16} />
                Back to Home
              </Link>

            </div>

          </div>

        </section>

      </div>
    </div>
  );
}

export default SignUp;
