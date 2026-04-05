import { Github, Linkedin, Mail, Sparkles, Twitter } from "lucide-react";

import { sectionLinks } from "../lib/content";

const socialLinks = [
  { href: "https://github.com", label: "GitHub", icon: Github },
  { href: "https://www.linkedin.com", label: "LinkedIn", icon: Linkedin },
  { href: "https://twitter.com", label: "Twitter", icon: Twitter },
  { href: "mailto:hello@smartreminder.app", label: "Email", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="section-shell pt-10">
      <div className="mx-auto max-w-7xl rounded-[34px] glass-panel px-6 py-10 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-aurora-600 to-coral-500 text-white shadow-glow">
                <Sparkles size={18} />
              </div>
              <div>
                <p className="font-display text-xl font-semibold">Smart Reminder</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">Immersive full-stack reminder experience</p>
              </div>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-300">
              Built with React, Tailwind, Framer Motion, React Three Fiber, Flask, MongoDB, JWT, and APScheduler to feel like
              a premium SaaS case study from the first scroll to the first notification.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Explore</p>
              <div className="mt-4 flex flex-col gap-3">
                {sectionLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className="text-sm font-semibold text-slate-700 transition hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Connect</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/60 transition duration-300 hover:-translate-y-0.5 hover:border-aurora-500/40 dark:border-white/10 dark:bg-white/5"
                      aria-label={social.label}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="soft-divider mt-10" />
        <div className="mt-6 flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Smart Reminder. Crafted to feel like a premium SaaS product.</p>
          <p>Long-scroll landing page, protected dashboard, live reminder scheduling.</p>
        </div>
      </div>
    </footer>
  );
}
