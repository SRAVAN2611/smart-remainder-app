import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { authHighlights } from "../lib/content";
import { getApiErrorMessage } from "../services/api";

const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters long."),
    email: z.string().email("Enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters long."),
    confirmPassword: z.string().min(8, "Confirm your password."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export default function Signup() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async ({ confirmPassword, ...values }) => {
    try {
      await registerUser(values);
      toast.success("Account created. Welcome to Smart Reminder.");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Unable to create your account right now."));
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden px-4 pb-10 pt-24 sm:px-6">
      <Navbar />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(circle_at_top_left,_rgba(255,107,95,0.18),_transparent_34%)]" />

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-8 sm:p-10"
        >
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-coral-500">Create account</p>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Start building a reminder flow that looks and feels premium</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
              Register once and you’re ready to create reminders, explore analytics, and experience scheduler-driven toasts.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">Full name</label>
              <input className="input-field" placeholder="Your name" {...register("name")} />
              {errors.name && <p className="mt-2 text-sm text-coral-500">{errors.name.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Email address</label>
              <input type="email" className="input-field" placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="mt-2 text-sm text-coral-500">{errors.email.message}</p>}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">Password</label>
                <input type="password" className="input-field" placeholder="Create a password" {...register("password")} />
                {errors.password && <p className="mt-2 text-sm text-coral-500">{errors.password.message}</p>}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Confirm password</label>
                <input type="password" className="input-field" placeholder="Repeat password" {...register("confirmPassword")} />
                {errors.confirmPassword && <p className="mt-2 text-sm text-coral-500">{errors.confirmPassword.message}</p>}
              </div>
            </div>

            <button type="submit" disabled={isSubmitting} className="btn-primary mt-4 w-full text-sm sm:text-base disabled:cursor-not-allowed disabled:opacity-70">
              {isSubmitting ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-300">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-aurora-500">
              Sign in
            </Link>
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-panel p-8 sm:p-10"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-aurora-500">Why it stands out</p>
          <h2 className="mt-4 text-4xl font-semibold">More than a dashboard. It’s a full product narrative.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            You’re signing into an app with cinematic storytelling on the front, and a real Flask-powered reminder system in
            the back.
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
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-300">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
