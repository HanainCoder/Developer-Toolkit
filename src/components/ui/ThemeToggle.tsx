import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  theme: "light" | "dark";
  onToggle: () => void;
}

export default function ThemeToggle({
  theme,
  onToggle,
}: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      className="
        flex h-10 w-10 items-center justify-center rounded-xl
        border border-slate-200 bg-white
        text-slate-600 transition
        hover:bg-slate-100
        dark:border-slate-800 dark:bg-slate-900
        dark:text-slate-300 dark:hover:bg-slate-800
      "
    >
      {theme === "dark" ? (
        <Sun size={18} />
      ) : (
        <Moon size={18} />
      )}
    </button>
  );
}