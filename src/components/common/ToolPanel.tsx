import type { ReactNode } from "react";

interface ToolPanelProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

export default function ToolPanel({
  title,
  action,
  children,
}: ToolPanelProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex min-h-14 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {title}
        </h3>

        {action}
      </div>

      {children}
    </section>
  );
}