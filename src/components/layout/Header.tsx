
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  Bell,
  Search,
  UserCircle,
  UserPlus,
  GraduationCap,
  CalendarDays,
  CheckCheck,
  X,
  Info,
  LogOut,
  Settings,
} from "lucide-react";

import { Link } from "react-router-dom";

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  icon: "user" | "learning" | "calendar" | "info";
  read: boolean;
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "New Employee Added",
    message: "A new employee has been added to the Employee Hub.",
    time: "5 minutes ago",
    icon: "user",
    read: false,
  },
  {
    id: 2,
    title: "Learning Module Updated",
    message: "M1 – Advanced JavaScript & TypeScript is available.",
    time: "1 hour ago",
    icon: "learning",
    read: false,
  },
  {
    id: 3,
    title: "Upcoming Event",
    message: "Don't forget to check your upcoming team activities.",
    time: "Yesterday",
    icon: "calendar",
    read: false,
  },
  {
    id: 4,
    title: "Welcome to Employee Hub",
    message: "Your employee management dashboard is ready.",
    time: "2 days ago",
    icon: "info",
    read: true,
  },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const [popupPosition, setPopupPosition] = useState({
    top: 0,
    left: 0,
  });

  const notificationRef = useRef<HTMLDivElement>(null);
  const notificationButtonRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  // Calculate notification dropdown position
  useEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      const button = notificationButtonRef.current;
      if (!button) return;

      const rect = button.getBoundingClientRect();
      const popupWidth = Math.min(420, window.innerWidth - 32);

      const left = Math.max(
        16,
        Math.min(
          rect.right - popupWidth,
          window.innerWidth - popupWidth - 16
        )
      );

      setPopupPosition({
        top: rect.bottom + 12,
        left,
      });
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen]);

  // Close notification dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (
        notificationRef.current?.contains(target) ||
        popupRef.current?.contains(target)
      ) {
        return;
      }

      setIsOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleProfileClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (!profileRef.current?.contains(target)) {
        setIsProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleProfileClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleProfileClickOutside
      );
    };
  }, []);

  // Mark one notification as read
  const markAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  // Get notification icon
  const getNotificationIcon = (type: Notification["icon"]) => {
    const iconClass = "h-5 w-5";

    switch (type) {
      case "user":
        return <UserPlus className={`${iconClass} text-blue-600`} />;

      case "learning":
        return (
          <GraduationCap className={`${iconClass} text-violet-600`} />
        );

      case "calendar":
        return (
          <CalendarDays className={`${iconClass} text-amber-600`} />
        );

      default:
        return <Info className={`${iconClass} text-emerald-600`} />;
    }
  };

  return (
    <>
      {/* Main Header */}
      <header className="sticky top-0 z-[100] flex min-h-[76px] w-full items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 shadow-sm backdrop-blur-md sm:px-6 lg:px-8">

        {/* Header Title */}
        <div className="min-w-0 flex-1 pl-8 sm:pl-12 lg:pl-16">
          <h2 className="text-lg font-bold tracking-tight text-slate-800 sm:text-xl">
            Employee Management
          </h2>

          <p className="hidden text-xs text-slate-500 sm:block">
            Manage your organization and workforce
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">

          {/* Search */}
          <div className="relative hidden lg:block">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search anything..."
              className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50 xl:w-72"
            />
          </div>

          {/* Notification Button */}
          <div className="relative" ref={notificationRef}>
            <button
              ref={notificationButtonRef}
              type="button"
              onClick={() => setIsOpen((previous) => !previous)}
              aria-label="Notifications"
              aria-expanded={isOpen}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition ${
                isOpen
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Bell size={21} />

              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Divider */}
          <div className="hidden h-9 w-px bg-slate-200 sm:block" />

          {/* Admin Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setIsProfileOpen((previous) => !previous)}
              aria-label="Admin profile menu"
              aria-expanded={isProfileOpen}
              className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50 sm:gap-3 sm:px-2"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                <UserCircle size={29} className="text-blue-600" />
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  Admin User
                </p>

                <p className="text-xs text-slate-500">
                  Administrator
                </p>
              </div>
            </button>

            {/* Profile Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 top-full z-[200] mt-3 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl">

                <div className="border-b border-slate-100 px-4 py-3">
                  <p className="text-sm font-semibold text-slate-800">
                    Admin User
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Administrator
                  </p>
                </div>

                <Link
                  to="/admin-profile"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  <Settings size={18} />
                  Admin Profile
                </Link>

                <div className="my-1 border-t border-slate-100" />

                <Link
                  to="/logout"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Notification Dropdown */}
      {isOpen &&
        createPortal(
          <div
            ref={popupRef}
            style={{
              position: "fixed",
              top: popupPosition.top,
              left: popupPosition.left,
              maxHeight: `calc(100vh - ${popupPosition.top}px - 16px)`,
            }}
            className="z-[9999] flex w-[min(420px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Popup Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4">
              <div>
                <h3 className="text-base font-bold text-slate-800">
                  Notifications
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  You have {unreadCount} unread notifications
                </p>
              </div>

              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    title="Mark all as read"
                    className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                  >
                    <CheckCheck size={19} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close notifications"
                  className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Notification List */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`flex gap-3 border-b border-slate-100 px-5 py-4 transition hover:bg-slate-50 ${
                      !notification.read ? "bg-blue-50/40" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                      {getNotificationIcon(notification.icon)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-slate-800">
                          {notification.title}
                        </h4>

                        {!notification.read && (
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                        )}
                      </div>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {notification.message}
                      </p>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-400">
                          {notification.time}
                        </span>

                        {!notification.read && (
                          <button
                            type="button"
                            onClick={() => markAsRead(notification.id)}
                            className="shrink-0 text-xs font-semibold text-blue-600 transition hover:text-blue-800"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-5 py-12 text-center">
                  <Bell className="mx-auto mb-3 h-9 w-9 text-slate-300" />

                  <p className="text-sm font-semibold text-slate-700">
                    No notifications
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    You're all caught up!
                  </p>
                </div>
              )}
            </div>

            {/* Popup Footer */}
            <div className="shrink-0 border-t border-slate-100 bg-slate-50 px-5 py-3 text-center">
              <p className="text-xs text-slate-400">
                Employee Hub Notifications
              </p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export default Header;
