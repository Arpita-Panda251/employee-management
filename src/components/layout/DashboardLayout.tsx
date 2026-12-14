
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Application Area */}
      <div className="flex min-h-screen min-w-0 flex-col">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="w-full flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1600px]">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white px-6 py-4 text-center">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Employee Hub. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default DashboardLayout;
