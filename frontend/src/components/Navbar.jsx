import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Sparkles, X } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { sectionLinks } from "../lib/content";
import { cn } from "../lib/utils";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHomePage = location.pathname === "/";

  const scrollToSection = (sectionId) => {
    setIsMenuOpen(false);

    if (!isHomePage) {
      navigate(`/#${sectionId}`);
      return;
    }

    const sectionElement = document.getElementById(sectionId);
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3 transition duration-300 sm:px-6",
          isScrolled || isMenuOpen ? "glass-panel" : "bg-transparent"
        )}
      >
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-aurora-600 to-coral-500 text-white shadow-glow">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="font-display text-base font-semibold">Smart Reminder</p>
            <p className="text-xs text-slate-500 dark:text-slate-300">Immersive planning OS</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {isHomePage &&
            sectionLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-semibold text-slate-600 transition hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              >
                {link.label}
              </button>
            ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          {user ? (
            <Link to="/dashboard" className="btn-primary text-sm">
              Open dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-sm">
                Login
              </Link>
              <Link to="/signup" className="btn-primary text-sm">
                Start free
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/50 text-slate-800 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-white"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="mx-auto mt-3 max-w-7xl rounded-[30px] glass-panel p-5 lg:hidden">
          <div className="flex flex-col gap-3">
            {isHomePage &&
              sectionLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="rounded-2xl bg-white/50 px-4 py-3 text-left text-sm font-semibold text-slate-700 dark:bg-white/5 dark:text-slate-200"
                >
                  {link.label}
                </button>
              ))}
            <div className="flex items-center justify-between pt-2">
              <ThemeToggle />
              {user ? (
                <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="btn-primary text-sm">
                  Open dashboard
                </Link>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="btn-secondary text-sm">
                    Login
                  </Link>
                  <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="btn-primary text-sm">
                    Signup
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
