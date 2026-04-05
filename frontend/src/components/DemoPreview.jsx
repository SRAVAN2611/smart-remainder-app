import { motion } from "framer-motion";
import { BellRing, CalendarCheck2, CheckCircle2, LayoutDashboard, Sparkles } from "lucide-react";

import { demoReminders } from "../lib/content";
import { fadeInUp, scaleIn } from "../lib/motion";
import AnimatedSection from "./AnimatedSection";

export default function DemoPreview() {
  return (
    <AnimatedSection id="demo">
      <div className="mx-auto max-w-7xl">
        <motion.div variants={fadeInUp} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-mint-400">Live preview</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">A dashboard mockup that already feels in motion before you log in</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            This section previews the product flow visually, with floating reminder cards, status states, and glassmorphism UI
            that mirrors the real post-login dashboard.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <motion.div variants={fadeInUp} className="space-y-5">
            {[
              {
                title: "See urgency at a glance",
                description: "Priority chips and triggered states keep your next action obvious, not buried.",
                icon: BellRing,
              },
              {
                title: "Glide between timeline and detail",
                description: "Cards, widgets, and analytics work together like a premium SaaS experience.",
                icon: LayoutDashboard,
              },
              {
                title: "Stay one step ahead",
                description: "Completion signals, upcoming reminders, and quick edits all live in the same flow.",
                icon: CalendarCheck2,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <motion.article key={item.title} variants={scaleIn} className="glass-panel flex gap-4 p-6">
                  <div className="rounded-2xl bg-aurora-500/15 p-3 text-aurora-500">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          <motion.div variants={fadeInUp} className="relative">
            <div className="glass-panel overflow-hidden p-5 sm:p-6">
              <div className="flex items-center justify-between rounded-[22px] bg-slate-950 px-4 py-3 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-coral-500" />
                    <span className="h-3 w-3 rounded-full bg-gold-400" />
                    <span className="h-3 w-3 rounded-full bg-mint-400" />
                  </div>
                  <p className="text-sm font-semibold">Smart Reminder Live Demo</p>
                </div>
                <Sparkles size={18} className="text-aurora-400" />
              </div>

              <div className="mt-5 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="space-y-3">
                  {demoReminders.map((reminder, index) => (
                    <motion.div
                      key={reminder.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      className="rounded-[24px] border border-white/15 bg-white/65 p-4 dark:bg-white/5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold">{reminder.title}</p>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            reminder.priority === "high"
                              ? "bg-coral-500/15 text-coral-500"
                              : reminder.priority === "medium"
                                ? "bg-aurora-500/15 text-aurora-500"
                                : "bg-mint-400/15 text-mint-400"
                          }`}
                        >
                          {reminder.priority}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-sm text-slate-500 dark:text-slate-300">
                        <span>{reminder.time}</span>
                        <span>{reminder.status}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="rounded-[28px] bg-slate-950 p-5 text-white shadow-glow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-white/45">Reminder detail</p>
                      <h3 className="mt-2 text-2xl font-semibold">Send sprint recap</h3>
                    </div>
                    <span className="rounded-full bg-aurora-500/20 px-3 py-1 text-xs font-semibold text-aurora-300">Today</span>
                  </div>

                  <div className="mt-6 space-y-4 rounded-[24px] border border-white/10 bg-white/5 p-5">
                    {[
                      "Summarize blockers",
                      "Share wins with links",
                      "Attach action items",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-mint-400" />
                        <p className="text-sm text-white/75">{item}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-[24px] bg-gradient-to-br from-aurora-500/20 to-coral-500/20 p-5">
                    <p className="text-sm text-white/70">
                      When it becomes due, the scheduler flips the reminder to triggered and the real dashboard shows a toast.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              viewport={{ once: true, amount: 0.3 }}
              className="absolute -right-4 -top-6 hidden rounded-[24px] bg-white px-5 py-4 shadow-soft dark:bg-slate-950 dark:text-white lg:block"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Completion pulse</p>
              <p className="mt-2 text-2xl font-semibold">81% on-time streak</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
