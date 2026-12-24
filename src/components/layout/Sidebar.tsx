
import { useState, useEffect, useRef } from "react";

import {
  LayoutDashboard,
  Users,
  Settings,
  GraduationCap,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Employee",
        path: "/employee",
        icon: Users,
      },
    ],
  },
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const sidebarRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsOpen((previous) => !previous);
  };

  // Close sidebar
  const closeSidebar = () => {
    setIsOpen(false);
  };

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        sidebarRef.current?.contains(target) ||
        toggleRef.current?.contains(target)
      ) {
        return;
      }

      setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close sidebar using Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      {/* Sidebar Logo Toggle Button */}
      <button
        ref={toggleRef}
        type="button"
        onClick={toggleSidebar}
        aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
        aria-expanded={isOpen}
        className={`fixed left-5 top-4 z-[110] flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg transition-all duration-200 ${
          isOpen
            ? "bg-blue-700 shadow-blue-200"
            : "bg-blue-600 hover:-translate-y-0.5 hover:bg-blue-700"
        }`}
      >
        {isOpen ? (
          <X size={23} />
        ) : (
          <GraduationCap size={25} />
        )}
      </button>

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        aria-hidden={!isOpen}
        className={`fixed left-0 top-0 z-[100] flex h-screen w-64 flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo Header */}
        <div className="flex h-20 items-center justify-between border-b border-slate-200 px-5 pl-20">

          <div>
            <h1 className="text-base font-bold text-slate-800">
              Employee Hub
            </h1>

            <p className="text-xs text-slate-400">
              Management System
            </p>
          </div>

        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">

          {navigation.map((section) => (
            <div key={section.title}>

              <p className="mb-3 px-3 text-xs font-semibold tracking-wider text-slate-400">
                {section.title}
              </p>

              <div className="space-y-1">

                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === "/"}
                      onClick={closeSidebar}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                          isActive
                            ? "bg-blue-50 text-blue-700"
                            : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                        }`
                      }
                    >
                      <Icon size={19} />

                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}

              </div>
            </div>
          ))}

        </nav>

        {/* Bottom Section */}
        <div className="border-t border-slate-200 p-4">

          <button
            type="button"
            onClick={closeSidebar}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
          >
            <Settings size={19} />
            Settings
          </button>

        </div>
      </aside>

      {/* Background Overlay */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-[90] bg-slate-900/30 backdrop-blur-[1px] transition-opacity"
        />
      )}
    </>
  );
}

export default Sidebar;
