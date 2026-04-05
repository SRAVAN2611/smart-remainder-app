import { motion } from "framer-motion";
import { CheckCircle2, Clock3, GripVertical, Pencil, Trash2 } from "lucide-react";

import { formatDateTime, getPriorityMeta, getStatusMeta } from "../lib/utils";

export default function ReminderCard({
  reminder,
  onEdit,
  onDelete,
  onComplete,
  dragHandleProps,
  isDragEnabled,
}) {
  const priority = getPriorityMeta(reminder.priority);
  const status = getStatusMeta(reminder.status);

  return (
    <motion.article whileHover={{ y: -6, scale: 1.005 }} className="glass-panel p-5 transition-shadow duration-300 hover:shadow-glow">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-[80%]">
          <div className="flex flex-wrap items-center gap-2">
            {isDragEnabled ? (
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/50 text-slate-400 transition hover:text-slate-700 dark:bg-white/5 dark:hover:text-white"
                aria-label="Reorder reminder"
                {...dragHandleProps}
              >
                <GripVertical size={14} />
              </button>
            ) : null}
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priority.chip}`}>{priority.label}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.chip}`}>{status.label}</span>
          </div>
          <h3 className="mt-4 text-2xl font-semibold">{reminder.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">
            {reminder.description || "No description added yet. Keep it brief or use the editor to add context."}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white dark:bg-white dark:text-slate-950">
          <p className="text-xs uppercase tracking-[0.22em] opacity-60">Scheduled</p>
          <p className="mt-2 text-sm font-semibold">{formatDateTime(reminder.scheduled_for)}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-300">
        <span className="inline-flex items-center gap-2">
          <Clock3 size={16} />
          {formatDateTime(reminder.scheduled_for)}
        </span>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onEdit(reminder)}
          className="btn-secondary text-sm"
        >
          <Pencil size={16} />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onComplete(reminder)}
          disabled={reminder.status === "completed"}
          className="btn-secondary text-sm disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCircle2 size={16} />
          Mark complete
        </button>
        <button
          type="button"
          onClick={() => onDelete(reminder)}
          className="inline-flex items-center gap-2 rounded-full border border-coral-500/20 bg-coral-500/10 px-5 py-3 text-sm font-semibold text-coral-500 transition duration-300 hover:-translate-y-0.5"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </motion.article>
  );
}
