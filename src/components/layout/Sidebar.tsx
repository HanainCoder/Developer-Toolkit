import { NavLink } from "react-router-dom";
import { Code2, LayoutDashboard } from "lucide-react";

import { tools } from "../../data/tools";

interface SidebarProps {
  onNavigate?: () => void;
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="flex h-18 items-center gap-3 border-b border-slate-200 px-6 dark:border-slate-800">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950">
          <Code2 size={20} />
        </div>

        <div>
          <h1 className="text-sm font-bold text-slate-900 dark:text-white">
            DevToolkit
          </h1>
          <p className="text-xs text-slate-500">
            Developer utilities
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        <NavLink
          to="/"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? "bg-slate-100 text-slate-950 dark:bg-slate-900 dark:text-white"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"
            }`
          }
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <div className="px-3 pb-2 pt-6 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Tools
        </div>

        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <NavLink
              key={tool.id}
              to={tool.path}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-100 text-slate-950 dark:bg-slate-900 dark:text-white"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {tool.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4 dark:border-slate-800">
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
            Client-side processing
          </p>

          <p className="mt-1 text-[11px] leading-4 text-slate-500">
            Your data stays in your browser.
          </p>
        </div>
      </div>
    </aside>
  );
}