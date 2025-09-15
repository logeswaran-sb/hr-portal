export default function ExitStepper({
  steps, current,
}: { steps: string[]; current: number; }) {
  return (
    <div className="w-full overflow-x-auto">
      <ol className="flex items-center gap-3 min-w-[600px]">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            <div className={`h-8 w-8 rounded-full grid place-items-center text-xs font-semibold border
              ${i === current ? "bg-brand-600 text-white border-brand-600" : i < current ? "bg-emerald-600 text-white border-emerald-600" : "bg-white dark:bg-slate-900 text-muted border-gray-300 dark:border-slate-700"}`}>
              {i < current ? "✓" : i + 1}
            </div>
            <span className={`text-sm ${i === current ? "font-medium" : "text-muted"}`}>{s}</span>
            {i < steps.length - 1 && <div className="w-10 h-px bg-gray-300 dark:bg-slate-700 mx-2" />}
          </li>
        ))}
      </ol>
    </div>
  );
}
