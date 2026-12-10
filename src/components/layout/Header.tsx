
import { useEffect, useRef, useState } from "react";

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

  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const notificationRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  // Close notification popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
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
        return <GraduationCap className={`${iconClass} text-purple-600`} />;

      case "calendar":
        return <CalendarDays className={`${iconClass} text-orange-600`} />;

      default:
        return <Info className={`${iconClass} text-emerald-600`} />;
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">

      {/* Header Title */}

<div className="ml-12 sm:ml-16">
  <h2 className="text-lg font-semibold text-slate-800">
    Employee Hub
  </h2>

  <p className="text-sm text-slate-500">
    The Employees Management System
  </p>
</div>

      <div className="flex items-center gap-4 sm:gap-5">

        {/* Search */}
        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-64 rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
          />
        </div>

        {/* Notification Button and Popup */}
        <div className="relative" ref={notificationRef}>

          <button
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-label="Notifications"
            aria-expanded={isOpen}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full transition ${
              isOpen
                ? "bg-blue-50 text-blue-600"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Bell size={21} />

            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {isOpen && (
            <div className="absolute right-0 top-14 z-50 w-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:w-[390px]">

              {/* Popup Header */}
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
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
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Notification List */}
              <div className="max-h-[380px] overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`flex gap-3 border-b border-slate-100 px-5 py-4 transition hover:bg-slate-50 ${
                        !notification.read ? "bg-blue-50/40" : ""
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100">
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

                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-[11px] text-slate-400">
                            {notification.time}
                          </span>

                          {!notification.read && (
                            <button
                              type="button"
                              onClick={() => markAsRead(notification.id)}
                              className="text-xs font-semibold text-blue-600 hover:text-blue-800"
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
              <div className="border-t border-slate-100 bg-slate-50 px-5 py-3 text-center">
                <p className="text-xs text-slate-400">
                  Employee Hub Notifications
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Admin Profile Navigation */}
        <Link
          to="/admin-profile"
          onClick={() => setIsOpen(false)}
          aria-label="Open Admin Profile"
          className="flex items-center gap-2 rounded-lg p-2 transition hover:bg-slate-50"
        >
          <UserCircle size={34} className="text-blue-600" />

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Admin User
            </p>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </Link>

      </div>
    </header>
  );
}

export default Header;
