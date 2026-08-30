import { Check, X } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}

export default function Toast({
  message,
  type = "success",
  onClose,
}: ToastProps) {
  return (
    <div
      className="
        fixed bottom-5 right-5 z-50
        flex max-w-sm items-center gap-3
        rounded-xl border border-slate-200
        bg-white px-4 py-3
        shadow-lg shadow-slate-900/10
        dark:border-slate-700
        dark:bg-slate-900
      "
      role="status"
    >
      <div
        className={`
          flex h-8 w-8 shrink-0 items-center
          justify-center rounded-lg
          ${
            type === "success"
              ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400"
              : "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400"
          }
        `}
      >
        {type === "success" ? (
          <Check size={16} />
        ) : (
          <X size={16} />
        )}
      </div>

      <p className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-200">
        {message}
      </p>

      <button
        type="button"
        onClick={onClose}
        className="
          text-slate-400 transition
          hover:text-slate-700
          dark:hover:text-white
        "
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}