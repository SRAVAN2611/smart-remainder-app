import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function ConfirmationDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  confirmVariant = "danger",
  isProcessing,
  onClose,
  onConfirm,
}) {
  const confirmClasses =
    confirmVariant === "danger"
      ? "inline-flex items-center justify-center rounded-full bg-coral-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
      : "btn-primary text-sm disabled:cursor-not-allowed disabled:opacity-70";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-panel w-full max-w-lg p-6 sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-coral-500/15 p-3 text-coral-500">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h3 className="text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-300">{description}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button type="button" onClick={onClose} className="btn-secondary text-sm">
                Cancel
              </button>
              <button type="button" onClick={onConfirm} disabled={isProcessing} className={confirmClasses}>
                {isProcessing ? "Processing..." : confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
