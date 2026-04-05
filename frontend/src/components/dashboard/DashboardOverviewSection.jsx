import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  CartesianGrid,
} from "recharts";
import { AlarmClockCheck, BellRing } from "lucide-react";

import EmptyState from "../EmptyState";
import { formatDateTime } from "../../lib/utils";

function getTooltipStyle() {
  return {
    borderRadius: "18px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(8,17,31,0.92)",
    color: "#f7fbff",
  };
}

export default function DashboardOverviewSection({
  overviewStats,
  timelineData,
  priorityData,
  upcomingReminders,
  triggeredReminders,
  onEditReminder,
  onCompleteReminder,
}) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total reminders", value: overviewStats.total, accent: "from-aurora-600 to-aurora-400" },
          { label: "Upcoming", value: overviewStats.upcoming, accent: "from-gold-400 to-coral-400" },
          { label: "Triggered", value: overviewStats.triggered, accent: "from-coral-500 to-coral-300" },
          { label: "Completed", value: overviewStats.completed, accent: "from-mint-400 to-aurora-400" },
        ].map((item) => (
          <motion.article key={item.label} whileHover={{ y: -4 }} className="glass-panel overflow-hidden p-5">
            <div className={`h-1.5 rounded-full bg-gradient-to-r ${item.accent}`} />
            <p className="mt-5 text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{item.label}</p>
            <p className="mt-3 font-display text-4xl font-semibold">{item.value}</p>
          </motion.article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="glass-panel p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">7-day flow</p>
              <h2 className="mt-2 text-2xl font-semibold">Reminder activity timeline</h2>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-300">Scheduled and completed motion</p>
          </div>

          <div className="mt-8 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="scheduledFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#19a7ff" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#19a7ff" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="completedFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#32d7a2" stopOpacity={0.42} />
                    <stop offset="100%" stopColor="#32d7a2" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.18)" />
                <XAxis dataKey="label" stroke="rgba(148,163,184,0.72)" />
                <Tooltip contentStyle={getTooltipStyle()} />
                <Area type="monotone" dataKey="scheduled" stroke="#19a7ff" strokeWidth={3} fill="url(#scheduledFill)" />
                <Area type="monotone" dataKey="completed" stroke="#32d7a2" strokeWidth={3} fill="url(#completedFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="glass-panel p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Priority split</p>
          <h2 className="mt-2 text-2xl font-semibold">Urgency distribution</h2>

          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={priorityData} dataKey="value" innerRadius={62} outerRadius={92} paddingAngle={6}>
                  {priorityData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={getTooltipStyle()} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid gap-3">
            {priorityData.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between rounded-[20px] border border-white/12 bg-white/55 px-4 py-3 dark:bg-white/5">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: entry.fill }} />
                  <p className="font-semibold">{entry.name}</p>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-300">{entry.value}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <article className="glass-panel p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Upcoming focus</p>
              <h2 className="mt-2 text-2xl font-semibold">Next reminders</h2>
            </div>
            <AlarmClockCheck className="text-aurora-500" />
          </div>

          <div className="mt-6 space-y-3">
            {upcomingReminders.length ? (
              upcomingReminders.map((reminder) => (
                <div key={reminder.id} className="rounded-[22px] border border-white/12 bg-white/60 px-4 py-4 dark:bg-white/5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold">{reminder.title}</p>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{formatDateTime(reminder.scheduled_for)}</p>
                    </div>
                    <button type="button" onClick={() => onEditReminder(reminder)} className="btn-secondary text-sm">
                      Edit
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState
                icon={AlarmClockCheck}
                title="No upcoming reminders"
                description="Create a reminder and your next priority will surface here with timing context."
              />
            )}
          </div>
        </article>

        <article className="glass-panel p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Live alerts</p>
              <h2 className="mt-2 text-2xl font-semibold">Triggered reminders</h2>
            </div>
            <BellRing className="text-coral-500" />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {triggeredReminders.length ? (
              triggeredReminders.map((reminder) => (
                <div key={reminder.id} className="rounded-[24px] bg-slate-950 p-5 text-white shadow-glow">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/45">Due now</p>
                  <h3 className="mt-3 text-xl font-semibold">{reminder.title}</h3>
                  <p className="mt-3 text-sm text-white/65">{reminder.description || "No description added."}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm text-white/55">{formatDateTime(reminder.scheduled_for)}</span>
                    <button type="button" onClick={() => onCompleteReminder(reminder)} className="btn-secondary text-sm text-white">
                      Resolve
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="md:col-span-2">
                <EmptyState
                  icon={BellRing}
                  title="No triggered reminders"
                  description="Realtime reminders will slide in here the moment APScheduler or Socket.IO flags them as due."
                />
              </div>
            )}
          </div>
        </article>
      </section>
    </div>
  );
}
