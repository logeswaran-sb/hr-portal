import { ChevronLeft, ChevronRight } from "lucide-react";
import { addWeeks, formatWeekRange, startOfWeekMonday } from "../lib/time";
import { useMemo } from "react";

export default function WeekPicker({ value, onChange }: { value: Date; onChange: (d: Date)=>void }) {
  const weekStart = useMemo(()=> startOfWeekMonday(value), [value]);
  const go = (delta:number)=> onChange(addWeeks(weekStart, delta));

  return (
    <div className="flex items-center gap-3">
      <button onClick={()=>go(-1)} className="btn-ghost border border-transparent hover:border-brand-100">
        <ChevronLeft className="h-4 w-4" />
      </button>
      <div className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border text-sm">
        <span className="font-medium">{formatWeekRange(weekStart)}</span>
      </div>
      <button onClick={()=>go(1)} className="btn-ghost border border-transparent hover:border-brand-100">
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
