import { Menu, Search } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";

interface HeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenMenu: () => void;
}

export default function Header({
  theme,
  onToggleTheme,
  onOpenMenu,
}: HeaderProps) {
  return (
    <header className="flex h-18 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur md:px-6 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMenu}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 md:hidden dark:border-slate-800 dark:text-slate-300"
        >
          <Menu size={20} />
        </button>

        <div className="relative hidden sm:block">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search tools..."
            className="h-10 w-64 rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-slate-600"
          />
        </div>

        <span className="text-sm font-medium text-slate-700 sm:hidden dark:text-slate-300">
          DevToolkit
        </span>
      </div>

      <ThemeToggle
        theme={theme}
        onToggle={onToggleTheme}
      />
    </header>
  );
}