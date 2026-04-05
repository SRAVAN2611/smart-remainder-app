import { motion } from "framer-motion";
import { Zap } from "lucide-react";

import { workflowSteps } from "../lib/content";
import { fadeInUp, slideInRight } from "../lib/motion";
import AnimatedSection from "./AnimatedSection";

export default function HowItWorks() {
  return (
    <AnimatedSection id="how-it-works">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div variants={fadeInUp} className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-coral-500">How it works</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">A reminder lifecycle that feels guided from the first click to the final nudge</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            The experience blends front-end storytelling with back-end orchestration. You set the reminder, Flask stores it,
            APScheduler watches the clock, and the dashboard reflects that state with elegant feedback.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/50 px-5 py-3 text-sm font-semibold dark:border-white/10 dark:bg-white/5">
            <div className="rounded-full bg-coral-500/15 p-2 text-coral-500">
              <Zap size={16} />
            </div>
            Scroll-driven progression keeps the section feeling alive.
          </div>
        </motion.div>

        <div className="relative space-y-7 before:absolute before:left-4 before:top-3 before:h-[calc(100%-2rem)] before:w-px before:bg-gradient-to-b before:from-aurora-500 before:via-aurora-300/40 before:to-transparent">
          {workflowSteps.map((step) => (
            <motion.article key={step.step} variants={slideInRight} className="relative pl-12">
              <div className="absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-aurora-500 to-coral-500 text-xs font-bold text-white shadow-glow">
                {step.step}
              </div>
              <div className="glass-panel p-7 sm:p-8">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Step {step.step}</p>
                <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{step.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
