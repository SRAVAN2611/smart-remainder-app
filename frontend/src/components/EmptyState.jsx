import { motion } from "framer-motion";

export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-10 text-center"
    >
      {Icon ? <Icon className="mx-auto text-aurora-500" size={34} /> : null}
      <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">{description}</p>
      {actionLabel && onAction ? (
        <button type="button" onClick={onAction} className="btn-primary mt-6 text-sm">
          {actionLabel}
        </button>
      ) : null}
    </motion.section>
  );
}
