import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import type { Tool } from "../../types";

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const Icon = tool.icon;

  return (
    <Link
      to={tool.path}
      className="
        group block rounded-2xl border border-slate-200
        bg-white p-5 transition-all duration-200
        hover:-translate-y-0.5 hover:border-slate-300
        hover:shadow-lg hover:shadow-slate-200/50
        dark:border-slate-800 dark:bg-slate-900
        dark:hover:border-slate-700
        dark:hover:shadow-black/20
      "
    >
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <Icon size={21} />
        </div>

        <ArrowRight
          size={18}
          className="text-slate-400 transition-transform group-hover:translate-x-1"
        />
      </div>

      <h3 className="mt-5 text-base font-semibold text-slate-900 dark:text-white">
        {tool.name}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
        {tool.description}
      </p>

      <div className="mt-5 text-xs font-medium text-slate-700 dark:text-slate-300">
        Open tool →
      </div>
    </Link>
  );
}