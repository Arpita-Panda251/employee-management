
import { Link } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserCircle,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 w-fit">
              <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200">
                <GraduationCap size={25} className="text-white" />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Employee Hub
                </h2>
                <p className="text-xs text-slate-500">
                  Management Portal
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-500 leading-7 mt-5 max-w-xs">
              Simplifying workforce management through smarter
              employee records, organizational insights, and
              continuous learning.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-5">
              QUICK LINKS
            </h3>

            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition"
                >
                  <ArrowUpRight size={15} />
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition"
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>
              </li>

              <li>
                <Link
                  to="/employee"
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition"
                >
                  <Users size={15} />
                  Employees
                </Link>
              </li>

              <li>
                <Link
                  to="/admin-profile"
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition"
                >
                  <UserCircle size={15} />
                  Admin Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-5">
              OUR PLATFORM
            </h3>

            <ul className="space-y-4">
              <li className="text-sm text-slate-500">
                Employee Management
              </li>
              <li className="text-sm text-slate-500">
                Workforce Overview
              </li>
              <li className="text-sm text-slate-500">
                Learning & Development
              </li>
              <li className="text-sm text-slate-500">
                Organizational Activities
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-5">
              SUPPORT & SECURITY
            </h3>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                <ShieldCheck size={19} className="text-blue-600" />
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-700">
                  Secure Workspace
                </h4>
                <p className="text-xs text-slate-500 leading-6 mt-1">
                  A centralized portal for authorized
                  employee access.
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-500 leading-6 mt-5">
              For account or access assistance, please contact
              your system administrator.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-xs text-slate-500 text-center">
            © {new Date().getFullYear()} Employee Hub. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            Employee Management System
          </div>

          <p className="text-xs text-slate-400">
            Designed for smarter workforce management.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
