type Props = { value: "Not Met" | "Met" | "Exceeded" };

export default function StatusPill({ value }: Props) {
  const map = {
    "Not Met": "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    "Met": "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
    "Exceeded": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  } as const;
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${map[value]}`}>{value}</span>;
}
