import { addWeeks as dfAddWeeks, format, startOfWeek } from "date-fns";

export function startOfWeekMonday(d: Date) {
  return startOfWeek(d, { weekStartsOn: 1 });
}
export function addWeeks(d: Date, n: number) {
  return dfAddWeeks(d, n);
}
export function formatWeekRange(weekStart: Date) {
  const end = dfAddWeeks(weekStart, 1);
  const from = format(weekStart, "MMM d");
  const to = format(new Date(end.getTime() - 24*60*60*1000), "MMM d, yyyy");
  return `${from} – ${to}`;
}
export function isoDate(d: Date) {
  return d.toISOString().slice(0,10);
}
