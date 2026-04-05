import { motion } from "framer-motion";

import { featureCards } from "../lib/content";
import { fadeInUp, scaleIn } from "../lib/motion";
import AnimatedSection from "./AnimatedSection";

export default function Features() {
  return (
    <AnimatedSection id="features">
      <div className="mx-auto max-w-7xl">
        <motion.div variants={fadeInUp} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-aurora-500">Features</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Everything you need, wrapped in a product story people remember</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Rich visuals and motion set the tone, but the substance is here too: real auth, reminder CRUD, filters,
            analytics, and live scheduler-driven state changes.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featureCards.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.title}
                variants={scaleIn}
                whileHover={{ y: -8, scale: 1.01 }}
                className="glass-panel group relative overflow-hidden p-7"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-aurora-500/10 via-transparent to-coral-500/10 opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="inline-flex rounded-2xl bg-slate-950 p-3 text-white shadow-glow dark:bg-white dark:text-slate-950">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold">{feature.title}</h3>
                  <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{feature.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
