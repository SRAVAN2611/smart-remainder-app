import { ShieldCheck, Users, BellRing, CheckCircle2 } from "lucide-react";

import LoadingSkeleton from "../LoadingSkeleton";
import EmptyState from "../EmptyState";
import { formatDateTime } from "../../lib/utils";

export default function AdminOverviewSection({ summary, loading }) {
  if (loading) {
    return <LoadingSkeleton cards={4} />;
  }

  if (!summary) {
    return (
      <EmptyState
        icon={ShieldCheck}
        title="Admin summary unavailable"
        description="The admin analytics endpoint did not return data yet. Try refreshing the dashboard."
      />
    );
  }

  const metrics = summary.metrics || {};

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total users", value: metrics.total_users ?? 0, icon: Users },
          { label: "Total reminders", value: metrics.total_reminders ?? 0, icon: BellRing },
          { label: "Triggered today", value: metrics.triggered_today ?? 0, icon: ShieldCheck },
          { label: "Completed total", value: metrics.completed_total ?? 0, icon: CheckCircle2 },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <article key={item.label} className="glass-panel p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="mt-3 font-display text-4xl font-semibold">{item.value}</p>
                </div>
                <div className="rounded-2xl bg-slate-950 p-3 text-white dark:bg-white dark:text-slate-950">
                  <Icon size={18} />
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="glass-panel p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Recent system activity</p>
        <h2 className="mt-2 text-2xl font-semibold">Latest reminders across the platform</h2>

        {(summary.recent_reminders || []).length ? (
          <div className="mt-6 grid gap-4 xl:grid-cols-2">
            {(summary.recent_reminders || []).map((reminder) => (
              <div key={reminder.id} className="rounded-[24px] border border-white/12 bg-white/60 p-5 dark:bg-white/5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold">{reminder.title}</p>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{formatDateTime(reminder.scheduled_for)}</p>
                  </div>
                  <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-slate-950">
                    {reminder.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={ShieldCheck}
            title="No system activity yet"
            description="Recent reminder activity will appear here once users begin creating reminders."
          />
        )}
      </section>
    </div>
  );
}
