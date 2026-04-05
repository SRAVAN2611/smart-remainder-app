import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { authHighlights } from "../lib/content";
import { getApiErrorMessage } from "../services/api";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters long."),
});

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const redirectPath = location.state?.from?.pathname || "/dashboard";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values) => {
    try {
      await login(values);
      toast.success("Welcome back. Your dashboard is ready.");
      navigate(redirectPath, { replace: true });
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Unable to sign in right now."));
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden px-4 pb-10 pt-24 sm:px-6">
      <Navbar />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(circle_at_top_right,_rgba(25,167,255,0.22),_transparent_34%)]" />

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-8 sm:p-10"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-aurora-500">Sign in</p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Return to your immersive reminder workspace</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Pick up where you left off with protected reminders, dashboard analytics, and scheduler-driven notifications.
          </p>

          <div className="mt-8 space-y-4">
            {authHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="rounded-[24px] border border-white/15 bg-white/60 p-5 dark:bg-white/5">
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-slate-950 p-3 text-white dark:bg-white dark:text-slate-950">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold">{item.title}</h2>
                      <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-300">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-panel p-8 sm:p-10"
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-coral-500">Account access</p>
            <h2 className="mt-4 text-4xl font-semibold">Sign in and jump straight into the dashboard</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">Email address</label>
              <input type="email" className="input-field" placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="mt-2 text-sm text-coral-500">{errors.email.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Password</label>
              <input type="password" className="input-field" placeholder="Enter your password" {...register("password")} />
              {errors.password && <p className="mt-2 text-sm text-coral-500">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary mt-4 w-full text-sm sm:text-base disabled:cursor-not-allowed disabled:opacity-70">
              {isSubmitting ? "Signing in..." : "Login to dashboard"}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-300">
            New here?{" "}
            <Link to="/signup" className="font-semibold text-aurora-500">
              Create an account
            </Link>
          </p>
        </motion.section>
      </div>
    </div>
  );
}
