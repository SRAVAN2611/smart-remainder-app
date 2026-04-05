import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, Flag, FileText, Type, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { toInputDateTime } from "../lib/utils";

const reminderSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters long.").max(120, "Keep the title under 120 characters."),
  description: z.string().max(280, "Keep the description under 280 characters.").optional(),
  datetime: z.string().min(1, "Date and time are required."),
  priority: z.enum(["low", "medium", "high"]),
  status: z.enum(["pending", "triggered", "completed"]),
});

function buildDefaultValues(initialValues) {
  return {
    title: initialValues?.title || "",
    description: initialValues?.description || "",
    datetime: toInputDateTime(initialValues?.scheduled_for),
    priority: initialValues?.priority || "medium",
    status: initialValues?.status || "pending",
  };
}

export default function ReminderModal({ open, onClose, onSubmit, initialValues, isSaving }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(reminderSchema),
    defaultValues: buildDefaultValues(initialValues),
  });

  useEffect(() => {
    if (open) {
      reset(buildDefaultValues(initialValues));
    }
  }, [initialValues, open, reset]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 px-4 py-10 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel w-full max-w-2xl overflow-hidden p-6 sm:p-8"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                  {initialValues ? "Edit reminder" : "Create reminder"}
                </p>
                <h3 className="mt-2 text-3xl font-semibold">
                  {initialValues ? "Refine your reminder" : "Capture the next thing that matters"}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/60 dark:border-white/10 dark:bg-white/5"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit((values) =>
                onSubmit({
                  ...values,
                  datetime: new Date(values.datetime).toISOString(),
                })
              )}
              className="mt-8 space-y-5"
            >
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <Type size={16} />
                  Title
                </label>
                <input className="input-field" placeholder="Ex: Prep recruiter follow-up email" {...register("title")} />
                {errors.title && <p className="mt-2 text-sm text-coral-500">{errors.title.message}</p>}
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <FileText size={16} />
                  Description
                </label>
                <textarea
                  rows={4}
                  className="input-field resize-none"
                  placeholder="Add context, links, or a note about why this matters."
                  {...register("description")}
                />
                {errors.description && <p className="mt-2 text-sm text-coral-500">{errors.description.message}</p>}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <CalendarClock size={16} />
                    Date & time
                  </label>
                  <input type="datetime-local" className="input-field" {...register("datetime")} />
                  {errors.datetime && <p className="mt-2 text-sm text-coral-500">{errors.datetime.message}</p>}
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Flag size={16} />
                    Priority
                  </label>
                  <select className="input-field" {...register("priority")}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Status</label>
                <select className="input-field" {...register("status")}>
                  <option value="pending">Pending</option>
                  <option value="triggered">Triggered</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:justify-end">
                <button type="button" onClick={onClose} className="btn-secondary text-sm">
                  Cancel
                </button>
                <button type="submit" disabled={isSaving} className="btn-primary text-sm disabled:cursor-not-allowed disabled:opacity-70">
                  {isSaving ? "Saving..." : initialValues ? "Update reminder" : "Create reminder"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
