import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function getTooltipStyle() {
  return {
    borderRadius: "18px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(8,17,31,0.92)",
    color: "#f7fbff",
  };
}

export default function DashboardAnalyticsSection({
  timelineData,
  sortedPriorityData,
  overviewStats,
  upcomingReminders,
}) {
  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <article className="glass-panel p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Completion patterns</p>
          <h2 className="mt-2 text-2xl font-semibold">How reminders move across the week</h2>
          <div className="mt-8 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.18)" />
                <XAxis dataKey="label" stroke="rgba(148,163,184,0.72)" />
                <YAxis stroke="rgba(148,163,184,0.72)" />
                <Tooltip contentStyle={getTooltipStyle()} />
                <Bar dataKey="scheduled" fill="#19a7ff" radius={[12, 12, 0, 0]} />
                <Bar dataKey="triggered" fill="#ff6b5f" radius={[12, 12, 0, 0]} />
                <Bar dataKey="completed" fill="#32d7a2" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="glass-panel p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Narrative summary</p>
          <h2 className="mt-2 text-2xl font-semibold">What your reminder behavior says</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-[24px] border border-white/12 bg-white/60 p-5 dark:bg-white/5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Biggest bucket</p>
              <p className="mt-2 text-xl font-semibold">{sortedPriorityData[0]?.name || "Medium"} priority leads right now</p>
            </div>
            <div className="rounded-[24px] border border-white/12 bg-white/60 p-5 dark:bg-white/5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Completion ratio</p>
              <p className="mt-2 text-xl font-semibold">
                {overviewStats.total ? Math.round((overviewStats.completed / overviewStats.total) * 100) : 0}% of reminders are completed
              </p>
            </div>
            <div className="rounded-[24px] border border-white/12 bg-white/60 p-5 dark:bg-white/5">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Next opportunity</p>
              <p className="mt-2 text-xl font-semibold">
                {upcomingReminders[0] ? `Focus on "${upcomingReminders[0].title}"` : "Create your next reminder to start building trend data"}
              </p>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
