
import {
  Users,
  UserRoundPlus,
  UserCheck,
  BookOpen,
  Clock,
  ArrowUpRight,
  Plus,
  GraduationCap,
  CalendarDays,
  Sparkles,
  Activity,
  TrendingUp,
} from "lucide-react";

import { Link } from "react-router-dom";

function Dashboard() {
  const stats = [
    {
      title: "Total Employees",
      value: "120",
      description: "Registered employees",
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100",
    },
    {
      title: "Active Employees",
      value: "108",
      description: "Currently active",
      icon: UserCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
    },
    {
      title: "New Employees",
      value: "12",
      description: "Recently onboarded",
      icon: UserRoundPlus,
      color: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-100",
    },
    {
      title: "Learning Modules",
      value: "6",
      description: "Available modules",
      icon: BookOpen,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-100",
    },
  ];

  const activities = [
    {
      title: "New employee added",
      description: "A new employee record was created.",
      time: "Recently",
      icon: UserRoundPlus,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Employee profile updated",
      description: "An employee profile was successfully updated.",
      time: "Recently",
      icon: UserCheck,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      title: "New learning module available",
      description: "A new learning module is available.",
      time: "Recently",
      icon: BookOpen,
      color: "bg-violet-100 text-violet-600",
    },
  ];

  const quickActions = [
    {
      title: "Add Employee",
      description: "Create a new employee record.",
      icon: UserRoundPlus,
      path: "/employee",
      color: "bg-blue-50 text-blue-600",
      hover: "hover:border-blue-300 hover:bg-blue-50/70",
    },
    {
      title: "View Employees",
      description: "Manage your employee records.",
      icon: Users,
      path: "/employee",
      color: "bg-emerald-50 text-emerald-600",
      hover: "hover:border-emerald-300 hover:bg-emerald-50/70",
    },
    {
      title: "Learning Modules",
      description: "Explore available learning modules.",
      icon: GraduationCap,
      path: "/learning",
      color: "bg-violet-50 text-violet-600",
      hover: "hover:border-violet-300 hover:bg-violet-50/70",
    },
    {
      title: "Attendance",
      description: "View employee attendance details.",
      icon: CalendarDays,
      path: "/attendance",
      color: "bg-amber-50 text-amber-600",
      hover: "hover:border-amber-300 hover:bg-amber-50/70",
    },
  ];

  return (
    <div className="w-full space-y-8">

      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-6 shadow-lg shadow-blue-900/10 sm:p-8 lg:p-9">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/10" />

        <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-white/5" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-50">
              <Sparkles size={14} />
              Employee Management Dashboard
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Welcome back, Arpita!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Here's an overview of your organization and what's happening today.
            </p>
          </div>

          <Link
            to="/employee"
            className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-md transition duration-200 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-lg"
          >
            <Plus size={19} />
            Add Employee
          </Link>

        </div>
      </section>

      {/* Organization Overview */}
      <section>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight text-slate-800">
                Organization Overview
              </h2>
            </div>

            <p className="mt-1 text-sm text-slate-500">
              A quick look at your employee statistics.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 shadow-sm">
            <TrendingUp size={15} className="text-emerald-600" />
            Current Overview
          </div>

        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className={`group rounded-2xl border ${stat.border} bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >

                <div className="flex items-start justify-between gap-3">

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
                  >
                    <Icon size={23} />
                  </div>

                  <span className="rounded-lg bg-slate-50 p-2 text-slate-400 transition group-hover:bg-blue-50 group-hover:text-blue-600">
                    <ArrowUpRight size={17} />
                  </span>

                </div>

                <div className="mt-5">

                  <h3 className="text-3xl font-bold tracking-tight text-slate-800">
                    {stat.value}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {stat.title}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {stat.description}
                  </p>

                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* Quick Actions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6 lg:p-7">

        <div className="mb-6 flex items-center justify-between gap-3">

          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-800">
              Quick Actions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Access frequently used features quickly.
            </p>
          </div>

          <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:flex">
            <Activity size={20} />
          </div>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                to={action.path}
                className={`group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition duration-200 hover:-translate-y-1 hover:shadow-md ${action.hover}`}
              >

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${action.color}`}
                >
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="text-sm font-bold text-slate-800">
                    {action.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {action.description}
                  </p>

                </div>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-slate-300 transition group-hover:text-blue-600"
                />

              </Link>
            );
          })}

        </div>
      </section>

      {/* Recent Activities */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6 lg:p-7">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <div>

            <div className="flex items-center gap-2">

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Activity size={19} />
              </div>

              <h2 className="text-xl font-bold tracking-tight text-slate-800">
                Recent Activities
              </h2>

            </div>

            <p className="mt-2 text-sm text-slate-500">
              Latest updates from your organization.
            </p>

          </div>

          <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            Latest Updates
          </span>

        </div>

        <div className="divide-y divide-slate-100">

          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <div
                key={index}
                className="group flex items-center gap-4 py-5 first:pt-0 last:pb-0"
              >

                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${activity.color} transition group-hover:scale-105`}
                >
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="text-sm font-semibold text-slate-800">
                    {activity.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                    {activity.description}
                  </p>

                </div>

                <span className="flex shrink-0 items-center gap-1.5 text-xs text-slate-400">
                  <Clock size={14} />
                  {activity.time}
                </span>

              </div>
            );
          })}

        </div>
      </section>

    </div>
  );
}

export default Dashboard;
