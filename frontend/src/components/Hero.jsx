import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BellRing, Play, ShieldCheck, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { fadeIn, fadeInUp, scaleIn, staggerContainer } from "../lib/motion";

const HeroScene = lazy(() => import("./HeroScene"));

const rotatingHighlights = [
  "zero missed follow-ups",
  "more intentional planning",
  "calmer, cleaner days",
];

export default function Hero() {
  const { user } = useAuth();
  const heroRef = useRef(null);
  const [activeHighlight, setActiveHighlight] = useState(0);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveHighlight((current) => (current + 1) % rotatingHighlights.length);
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section ref={heroRef} id="hero" className="section-shell min-h-screen pt-28 lg:pt-36">
      <Suspense
        fallback={<div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_rgba(25,167,255,0.2),_transparent_55%)]" />}
      >
        <HeroScene />
      </Suspense>
      <div className="floating-ring left-[10%] top-28 h-40 w-40 bg-aurora-500/20" />
      <div className="floating-ring right-[8%] top-[26%] h-48 w-48 bg-coral-500/18" />

      <motion.div
        initial="hidden"
        animate="show"
        variants={staggerContainer}
        className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]"
      >
        <motion.div style={{ y: contentY }} className="relative z-10">
          <motion.div
            variants={scaleIn}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/55 px-4 py-2 text-sm font-semibold text-slate-700 shadow-soft dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-mint-400" />
            Full-stack reminder experience with motion, analytics, and live scheduling
          </motion.div>

          <motion.h1 variants={fadeInUp} className="mt-8 max-w-4xl text-5xl font-semibold leading-[0.94] sm:text-6xl lg:text-7xl">
            Smart reminders built for{" "}
            <span className="gradient-text">
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotatingHighlights[activeHighlight]}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {rotatingHighlights[activeHighlight]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl"
          >
            A premium full-stack web app that turns reminder management into a cinematic product experience, then backs it
            up with JWT auth, Mongo persistence, APScheduler automation, charts, toasts, and a beautiful dashboard.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link to={user ? "/dashboard" : "/signup"} className="btn-primary text-sm sm:text-base">
              {user ? "Launch dashboard" : "Build your reminder flow"}
              <ArrowRight size={18} />
            </Link>
            <button
              type="button"
              onClick={() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="btn-secondary text-sm sm:text-base"
            >
              <Play size={18} />
              Explore live preview
            </button>
          </motion.div>

          <motion.div variants={fadeIn} className="mt-12 grid max-w-2xl gap-4 sm:grid-cols-3">
            {[
              { label: "Smooth scroll engine", value: "Lenis" },
              { label: "3D layer", value: "R3F" },
              { label: "Reminder scheduler", value: "APScheduler" },
            ].map((item) => (
              <div key={item.label} className="rounded-[24px] border border-white/20 bg-white/45 px-4 py-4 shadow-soft dark:border-white/10 dark:bg-white/5">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="mt-2 font-display text-xl font-semibold">{item.value}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={{ y: cardY }} variants={fadeInUp} className="relative mx-auto w-full max-w-xl">
          <motion.div
            whileHover={{ rotateX: -4, rotateY: 5, scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="glass-panel relative overflow-hidden p-6 sm:p-7"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-aurora-500/10 via-transparent to-coral-500/10" />
            <div className="relative flex items-start justify-between gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Live focus board</p>
                <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">Your day, elevated into a visual command center</h3>
              </div>
              <div className="rounded-full bg-white/60 p-3 dark:bg-white/8">
                <BellRing className="text-coral-500" />
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <div className="rounded-[26px] bg-slate-950/90 p-5 text-white shadow-glow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-white/50">Triggered reminder</p>
                    <p className="mt-2 text-xl font-semibold">Call design mentor</p>
                  </div>
                  <span className="rounded-full bg-coral-500/20 px-3 py-1 text-xs font-semibold text-coral-300">High priority</span>
                </div>
                <p className="mt-4 text-sm text-white/70">Toast fires as soon as the scheduler marks it due. No stale dashboard refreshes.</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/12 bg-white/70 p-5 dark:bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-aurora-500/15 p-3 text-aurora-500">
                      <TrendingUp size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">This week</p>
                      <p className="mt-1 text-2xl font-semibold">+37%</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">Better follow-through with status-aware analytics.</p>
                </div>

                <div className="rounded-[24px] border border-white/12 bg-white/70 p-5 dark:bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-mint-400/15 p-3 text-mint-400">
                      <ShieldCheck size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Protected</p>
                      <p className="mt-1 text-2xl font-semibold">JWT</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">Each user’s reminders stay scoped and secured.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="absolute -bottom-8 -left-6 hidden rounded-[26px] bg-slate-950 px-5 py-4 text-white shadow-glow lg:block"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-white/45">24h system pulse</p>
            <p className="mt-2 text-2xl font-semibold">14 reminders surfaced</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
