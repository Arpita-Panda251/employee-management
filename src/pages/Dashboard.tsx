
type StatItem = {
  title: string;
  value: string;
  description: string;
  icon: string;
  color: string;
  iconBg: string;
};

const statistics: StatItem[] = [
  {
    title: "Total Employee",
    value: "120",
    description: "Employee registered",
    icon: "👥",
    color: "border-blue-100 bg-blue-50/70",
    iconBg: "bg-blue-100",
  },
  {
    title: "Active Employee",
    value: "108",
    description: "Currently active",
    icon: "✓",
    color: "border-emerald-100 bg-emerald-50/70",
    iconBg: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "New Employee",
    value: "12",
    description: "Recently added",
    icon: "＋",
    color: "border-purple-100 bg-purple-50/70",
    iconBg: "bg-purple-100 text-purple-600",
  },
  {
    title: "Learning Modules",
    value: "6",
    description: "M1 learning milestones",
    icon: "🎓",
    color: "border-orange-100 bg-orange-50/70",
    iconBg: "bg-orange-100",
  },
];

const quickLinks = [
  { label: "View Employee", icon: "👥", link: "/employee" },
  { label: "Access Learning", icon: "🎓", link: "/learning" },
  { label: "Check Reports", icon: "📊", link: "/reports" },
  { label: "Update Profile", icon: "👤", link: "/profile" },
];

function Dashboard() {
  return (
    <div className="min-h-full space-y-7 pb-8">

      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-100 via-blue-50 to-indigo-100 px-7 py-10 md:px-10">

        <div className="relative z-10 max-w-2xl">
          <span className="inline-block rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold text-blue-700">
            EMPLOYEE MANAGEMENT PORTAL
          </span>

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-800 md:text-3xl">
            Welcome to Employee Hub! 👋
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base">
            Here's an overview of your employee management system.
            Manage your team, track progress and stay updated.
          </p>

          <div className="mt-6 h-1.5 w-16 rounded-full bg-blue-600" />
        </div>

        <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-blue-200/40" />
        <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-indigo-200/40" />

        <div className="absolute bottom-5 right-8 hidden text-8xl opacity-20 lg:block">
          🏢
        </div>
      </section>

      {/* Statistics Cards */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Dashboard Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your employee statistics at a glance
            </p>
          </div>

          <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600">
            Overall Statistics
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.title}
              className={`group rounded-2xl border p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${item.color}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">
                    {item.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-800">
                    {item.value}
                  </h3>
                </div>

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-sm ${item.iconBg}`}
                >
                  {item.icon}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <p className="text-xs text-slate-500">
                  {item.description}
                </p>

                <span className="text-lg text-slate-400 transition group-hover:translate-x-1">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning and Quick Links */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Learning Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Current Learning Milestone
              </span>

              <h2 className="mt-3 text-xl font-bold text-slate-800">
                M1 – Advanced JavaScript & TypeScript
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Strengthen your JavaScript fundamentals and learn
                to develop type-safe React applications.
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600">
              In Progress
            </span>
          </div>

          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600">
                Learning Progress
              </span>

              <span className="text-sm font-bold text-slate-800">
                0%
              </span>
            </div>

            <div
              className="h-3 overflow-hidden rounded-full bg-slate-100"
              role="progressbar"
              aria-valuenow={0}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full w-0 rounded-full bg-blue-600" />
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Start your learning journey today!
            </p>
          </div>

          <div className="mt-7">
            <a
              href="/learning"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
            >
              Start Learning
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-xl">
              ⚡
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Quick Links
              </h2>
              <p className="text-xs text-slate-500">
                Quick access to important pages
              </p>
            </div>
          </div>

          <div className="space-y-1">
            {quickLinks.map((item) => (
              <a
                key={item.label}
                href={item.link}
                className="flex items-center justify-between rounded-xl px-3 py-3 transition hover:bg-blue-50"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm font-medium text-slate-600">
                    {item.label}
                  </span>
                </div>

                <span className="text-lg text-slate-400">›</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="border-t border-slate-200 pt-5 text-center">
        <p className="text-xs text-slate-400">
          Employee's Hub © 2026. All rights reserved.
        </p>
      </div>

    </div>
  );
}

export default Dashboard;
