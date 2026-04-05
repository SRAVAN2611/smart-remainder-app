import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { useInView } from "react-intersection-observer";

import { landingAnalytics, landingStats } from "../lib/content";
import { fadeInUp, scaleIn } from "../lib/motion";
import AnimatedSection from "./AnimatedSection";

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!inView) {
      return undefined;
    }

    let frameId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.round(progress * value));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(updateCounter);
      }
    };

    frameId = window.requestAnimationFrame(updateCounter);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl font-semibold sm:text-5xl">
      {count}
      {suffix}
    </span>
  );
}

export default function AnalyticsPreview() {
  return (
    <AnimatedSection id="analytics">
      <div className="mx-auto max-w-7xl">
        <motion.div variants={fadeInUp} className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-aurora-500">Analytics preview</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">The data layer feels just as polished as the cinematic landing page</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Recharts-powered visualizations reveal how reminders move through your week, while counters and trend cards
              make the homepage feel product-rich instead of decorative.
            </p>
          </div>

          <div className="rounded-full border border-white/20 bg-white/55 px-5 py-3 text-sm font-semibold dark:border-white/10 dark:bg-white/5">
            Scroll-triggered counters and charts activate when the section enters view.
          </div>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div variants={scaleIn} className="glass-panel p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Weekly reminder flow</p>
                <h3 className="mt-2 text-2xl font-semibold">Volume versus completions</h3>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-300">Immersive preview data</p>
            </div>

            <div className="mt-8 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={landingAnalytics}>
                  <defs>
                    <linearGradient id="remindersGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#19a7ff" stopOpacity={0.55} />
                      <stop offset="100%" stopColor="#19a7ff" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="completedGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#32d7a2" stopOpacity={0.42} />
                      <stop offset="100%" stopColor="#32d7a2" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.18)" />
                  <XAxis dataKey="day" stroke="rgba(148, 163, 184, 0.7)" />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "18px",
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(8,17,31,0.92)",
                      color: "#f7fbff",
                    }}
                  />
                  <Area type="monotone" dataKey="reminders" stroke="#19a7ff" fill="url(#remindersGradient)" strokeWidth={3} />
                  <Area type="monotone" dataKey="completed" stroke="#32d7a2" fill="url(#completedGradient)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="grid gap-5">
            {landingStats.map((stat) => (
              <motion.article key={stat.label} variants={scaleIn} className="glass-panel p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{stat.label}</p>
                <div className="mt-4">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Designed to show momentum, urgency, and consistency without forcing the user into a spreadsheet mindset.
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
