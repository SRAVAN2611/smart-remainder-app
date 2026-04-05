import { CalendarDays, LogOut, Plus, ShieldCheck, Sparkles, Wifi, WifiOff } from "lucide-react";

import { getInitials } from "../lib/utils";
import ThemeToggle from "./ThemeToggle";

export default function DashboardTopbar({ user, onCreateReminder, onLogout, triggeredCount, socketConnected }) {
  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <div className="glass-panel flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Welcome back, {user?.name?.split(" ")[0] || "there"}</h1>
          <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">
            Keep your next commitments visible, actionable, and beautifully organized.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] dark:bg-white/5">
              <ShieldCheck size={14} />
              {user?.role || "user"}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] dark:bg-white/5">
              {socketConnected ? <Wifi size={14} className="text-mint-400" /> : <WifiOff size={14} className="text-coral-500" />}
              {socketConnected ? "Realtime live" : "Realtime reconnecting"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ThemeToggle />
          <button type="button" onClick={onCreateReminder} className="btn-primary text-sm">
            <Plus size={16} />
            New reminder
          </button>
          <button type="button" onClick={onLogout} className="btn-secondary text-sm">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
        <div className="rounded-[24px] bg-slate-950 px-5 py-4 text-white shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-white/50">Today</p>
              <p className="mt-2 text-lg font-semibold">{today}</p>
            </div>
            <CalendarDays className="text-aurora-300" />
          </div>
        </div>

        <div className="rounded-[24px] border border-white/15 bg-white/60 px-5 py-4 dark:bg-white/5">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Triggered now</p>
          <p className="mt-2 text-2xl font-semibold">{triggeredCount}</p>
        </div>

        <div className="rounded-[24px] border border-white/15 bg-white/60 px-5 py-4 dark:bg-white/5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-aurora-600 to-coral-500 text-sm font-bold text-white">
              {getInitials(user?.name)}
            </div>
            <div>
              <p className="font-semibold">{user?.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-300">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[24px] border border-white/15 bg-gradient-to-r from-aurora-500/12 to-coral-500/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-white/50 p-3 dark:bg-white/5">
            <Sparkles size={18} className="text-aurora-500" />
          </div>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-200">
            Due reminders are promoted to <span className="font-semibold">triggered</span> by APScheduler and surfaced here with toast notifications.
          </p>
        </div>
      </div>
    </div>
  );
}
