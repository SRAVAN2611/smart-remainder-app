import { motion } from "framer-motion";
import { Quote } from "lucide-react";

import { testimonials } from "../lib/content";
import { fadeInUp } from "../lib/motion";
import AnimatedSection from "./AnimatedSection";

export default function Testimonials() {
  const loopingTestimonials = [...testimonials, ...testimonials];

  return (
    <AnimatedSection id="testimonials">
      <div className="mx-auto max-w-7xl">
        <motion.div variants={fadeInUp} className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-coral-500">Testimonials</p>
          <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">A polished build that feels memorable before anyone opens the code</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Sliding review cards keep the section in motion while reinforcing the product’s premium identity.
          </p>
        </motion.div>

        <div className="mt-14 overflow-hidden">
          <motion.div
            className="flex w-max gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 24, repeat: Infinity }}
          >
            {loopingTestimonials.map((testimonial, index) => (
              <article key={`${testimonial.name}-${index}`} className="glass-panel w-[320px] shrink-0 p-6 sm:w-[380px]">
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-coral-500/15 p-3 text-coral-500">
                    <Quote size={20} />
                  </div>
                  <span className="rounded-full bg-white/60 px-3 py-1 text-xs font-semibold dark:bg-white/5">5.0</span>
                </div>
                <p className="mt-6 text-lg leading-8 text-slate-700 dark:text-slate-100">"{testimonial.quote}"</p>
                <div className="mt-8">
                  <p className="font-display text-lg font-semibold">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{testimonial.role}</p>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
