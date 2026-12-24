import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2, GraduationCap } from "lucide-react";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to the home page after 3 seconds
    const timer = setTimeout(() => {
      navigate("/");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#F4F7FC] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 p-8 sm:p-10 text-center">

        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center">
            <GraduationCap size={34} className="text-white" />
          </div>
        </div>

        <div className="flex justify-center mb-5">
          <CheckCircle2 size={52} className="text-green-500" />
        </div>

        <h1 className="text-2xl font-bold text-[#172B4D]">
          Successfully Logged Out!
        </h1>

        <p className="text-slate-500 mt-3 leading-6">
          You have successfully logged out of Employee Hub.
          Thank you for visiting!
        </p>

        <p className="text-sm text-slate-400 mt-5">
          Redirecting you to the home page...
        </p>

        <Link
          to="/signin"
          className="mt-7 w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center transition"
        >
          Sign In Again
        </Link>

        <Link
          to="/"
          className="block mt-4 text-sm text-slate-500 hover:text-blue-600 transition"
        >
          Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Logout;