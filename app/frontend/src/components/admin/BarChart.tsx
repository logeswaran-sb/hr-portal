export default function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div className="space-y-2">
      {data.map(d => (
        <div key={d.label}>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted">{d.label}</span>
            <span className="text-muted">{d.value}</span>
          </div>
          <div className="h-2 rounded bg-gray-200 dark:bg-slate-800 overflow-hidden">
            <div className="h-full bg-brand-600 rounded" style={{ width: `${(d.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
