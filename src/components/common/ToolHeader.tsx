interface ToolHeaderProps {
  title: string;
  description: string;
}

export default function ToolHeader({
  title,
  description,
}: ToolHeaderProps) {
  return (
    <div className="mb-7">
      <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
        {title}
      </h2>

      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}