
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="ml-64 flex-1 min-w-0">

        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="p-8">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;
