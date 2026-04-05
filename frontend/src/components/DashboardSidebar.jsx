import { BarChart3, LayoutDashboard, ListTodo, Shield } from "lucide-react";

import { cn } from "../lib/utils";

const baseDashboardViews = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "reminders", label: "Reminders", icon: ListTodo },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

export default function DashboardSidebar({ activeView, onChangeView, isAdmin }) {
  const dashboardViews = isAdmin
    ? [...baseDashboardViews, { id: "admin", label: "Admin", icon: Shield }]
    : baseDashboardViews;

  return (
    <aside className="glass-panel h-fit w-full p-5 lg:sticky lg:top-6 lg:w-72">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Workspace</p>
      <h2 className="mt-3 font-display text-2xl font-semibold">Command center</h2>
      <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">
        Jump between overview insights, your full reminder list, and deeper analytics without leaving the page.
      </p>

      <div className="mt-8 space-y-3">
        {dashboardViews.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-[22px] px-4 py-4 text-left transition duration-300",
                activeView === item.id
                  ? "bg-slate-950 text-white shadow-glow dark:bg-white dark:text-slate-950"
                  : "bg-white/60 text-slate-700 hover:-translate-y-0.5 dark:bg-white/5 dark:text-slate-200"
              )}
            >
              <div className="rounded-2xl bg-white/10 p-2">
                <Icon size={18} />
              </div>
              <div>
                <p className="font-semibold">{item.label}</p>
                <p className="text-xs opacity-70">
                  {item.id === "overview"
                    ? "Highlights"
                    : item.id === "reminders"
                      ? "Manage tasks"
                      : item.id === "analytics"
                        ? "Patterns & trends"
                        : "Role-based access"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
