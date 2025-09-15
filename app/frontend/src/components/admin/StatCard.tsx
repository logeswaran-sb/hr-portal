import TrendSparkline from "./TrendSparkline";

export default function StatCard({
  title, value, suffix, hint, trend,
}: { title: string; value: string | number; suffix?: string; hint?: string; trend?: number[] }) {
  return (
    <div className="card">
      <div className="text-sm text-muted">{title}</div>
      <div className="mt-1 text-2xl font-semibold">
        {value}{suffix ? <span className="text-base text-muted">{suffix}</span> : null}
      </div>
      {hint && <div className="text-xs text-muted mt-1">{hint}</div>}
      {trend && <div className="mt-2"><TrendSparkline points={trend} /></div>}
    </div>
  );
}
