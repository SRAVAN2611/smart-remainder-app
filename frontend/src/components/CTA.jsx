import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { fadeInUp } from "../lib/motion";
import AnimatedSection from "./AnimatedSection";

export default function CTA() {
  const { user } = useAuth();

  return (
    <AnimatedSection>
      <motion.div variants={fadeInUp} className="mx-auto max-w-6xl rounded-[38px] bg-slate-950 px-6 py-14 text-white shadow-glow sm:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-aurora-300">Call to action</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Turn your reminder app into the project people remember after the demo ends</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
              Sign up to manage real reminders, explore analytics, and show off a full-stack product that feels premium at
              every scroll depth.
            </p>
          </div>

          <div className="space-y-5 rounded-[30px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-mint-400/15 p-3 text-mint-400">
                <ShieldCheck size={18} />
              </div>
              <div>
                <p className="text-lg font-semibold">Protected reminders, polished analytics, live toasts</p>
                <p className="mt-2 text-sm leading-7 text-white/65">Everything is wired for an end-to-end demo, not just a static mockup.</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to={user ? "/dashboard" : "/signup"} className="btn-primary text-sm sm:text-base">
                {user ? "Go to dashboard" : "Create an account"}
                <ArrowRight size={18} />
              </Link>
              {!user && (
                <Link to="/login" className="btn-secondary text-sm text-white sm:text-base">
                  Existing user login
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatedSection>
  );
}
