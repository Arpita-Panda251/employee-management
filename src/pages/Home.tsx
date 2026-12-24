
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Users,
  ChartNoAxesCombined,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#F4F7FC] flex items-center justify-center p-3 sm:p-5">

      <div className="relative w-full max-w-7xl min-h-[650px] lg:min-h-0 lg:h-full lg:max-h-[850px] bg-[#10264A] rounded-2xl sm:rounded-[28px] overflow-hidden shadow-2xl shadow-slate-300/50 flex flex-col px-5 sm:px-9 lg:px-14 py-5 sm:py-7">

        {/* Background Decorations */}
        <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

        <div className="absolute right-0 top-0 opacity-[0.08] pointer-events-none">
          <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
            <circle cx="170" cy="170" r="125" stroke="white" strokeWidth="1.5" />
            <circle cx="170" cy="170" r="90" stroke="white" strokeWidth="1.5" />
            <circle cx="170" cy="170" r="55" stroke="white" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Header */}
        <header className="relative z-10 flex items-center justify-between gap-4 shrink-0">

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
              <GraduationCap size={28} className="text-white" />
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

          <nav className="flex items-center gap-3">
            <Link
              to="/signin"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold !text-white border border-white/30 hover:bg-white/10 transition"
            >
              Sign In
            </Link>

            <Link
              to="/signup"
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-white !text-[#10264A] hover:bg-blue-50 transition"
            >
              Sign Up
            </Link>
          </nav>

        </header>

        {/* Main Content */}
        <main className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-8 lg:gap-12 py-8 lg:py-4">

          {/* Left Section */}
          <section className="max-w-2xl">

            {/* Welcome Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm text-blue-100 mb-5">
              <Sparkles size={16} />
              Your workplace, simplified
            </div>

            {/* Main Heading */}
            <h2 className="!text-white text-4xl sm:text-5xl xl:text-[58px] font-bold leading-[1.12] tracking-tight">
              Empower Your
              <span className="block !text-[#75C8FF]">
                People.
              </span>
              Manage Your
              <span className="block !text-white">
                Workforce.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 text-blue-100/80 text-sm sm:text-base leading-7 max-w-xl">
              A smarter way to manage employee information,
              monitor organizational activities, and support
              continuous learning and development.
            </p>

            {/* Navigation Buttons */}
            <div className="flex flex-wrap gap-4 mt-7">

              <Link
                to="/signin"
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl bg-white !text-[#10264A] font-semibold hover:bg-blue-50 transition shadow-lg"
              >
                Sign In
                <ArrowRight size={19} />
              </Link>

              <Link
                to="/signup"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl border border-white/30 !text-white font-semibold hover:bg-white/10 transition"
              >
                Create Account
              </Link>

            </div>

          </section>

          {/* Right Section - Features */}
          <section className="flex flex-col gap-4 lg:pl-5">

            <div className="mb-1">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#75C8FF] uppercase">
                Everything in one place
              </p>
              <h3 className="!text-white text-2xl sm:text-3xl font-bold mt-2">
                Manage smarter.
                <span className="block text-blue-200">
                  Work better.
                </span>
              </h3>
            </div>

            {/* Feature 1 */}
            <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 sm:p-5 hover:bg-white/[0.12] hover:border-white/20 transition duration-300">

              <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-400/15 flex items-center justify-center">
                <Users size={24} className="text-[#75C8FF]" />
              </div>

              <div>
                <h4 className="!text-white font-semibold text-base">
                  Employee Management
                </h4>
                <p className="text-sm text-blue-200/70 mt-1">
                  Centralized employee records and information.
                </p>
              </div>

            </div>

            {/* Feature 2 */}
            <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 sm:p-5 hover:bg-white/[0.12] hover:border-white/20 transition duration-300">

              <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-400/15 flex items-center justify-center">
                <ChartNoAxesCombined size={24} className="text-[#75C8FF]" />
              </div>

              <div>
                <h4 className="!text-white font-semibold text-base">
                  Smart Analytics
                </h4>
                <p className="text-sm text-blue-200/70 mt-1">
                  Monitor activities and workforce insights.
                </p>
              </div>

            </div>

            {/* Feature 3 */}
            <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 sm:p-5 hover:bg-white/[0.12] hover:border-white/20 transition duration-300">

              <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-400/15 flex items-center justify-center">
                <GraduationCap size={24} className="text-[#75C8FF]" />
              </div>

              <div>
                <h4 className="!text-white font-semibold text-base">
                  Learning & Development
                </h4>
                <p className="text-sm text-blue-200/70 mt-1">
                  Encourage learning and employee growth.
                </p>
              </div>

            </div>

          </section>

        </main>

        {/* Bottom Notice */}
        <footer className="relative z-10 flex items-center gap-2 border-t border-white/15 pt-4 shrink-0">
          <ShieldCheck size={17} className="text-blue-300" />
          <p className="text-xs text-blue-200/70">
            A centralized workspace for smarter workforce management.
          </p>
        </footer>

      </div>
    </div>
  );
}

export default Home;
