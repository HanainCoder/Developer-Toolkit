import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CopyButtonProps {
  value: string;
  disabled?: boolean;
}

export default function CopyButton({
  value,
  disabled = false,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value || disabled) return;

    try {
      await navigator.clipboard.writeText(value);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={disabled || !value}
      className="
        inline-flex items-center gap-2 rounded-lg
        border border-slate-200 bg-white px-3 py-2
        text-xs font-medium text-slate-600
        transition hover:bg-slate-50
        disabled:cursor-not-allowed disabled:opacity-40
        dark:border-slate-700 dark:bg-slate-900
        dark:text-slate-300 dark:hover:bg-slate-800
      "
    >
      {copied ? (
        <>
          <Check size={14} />
          Copied
        </>
      ) : (
        <>
          <Copy size={14} />
          Copy
        </>
      )}
    </button>
  );
}