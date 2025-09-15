import { useMemo } from "react";

export type Entry = {
  id: string;
  project?: string;
  task?: string;
  mon?: number; tue?: number; wed?: number; thu?: number; fri?: number; sat?: number; sun?: number;
};
export type GridProps = {
  entries: Entry[];
  readOnly?: boolean;
  onChange: (entries: Entry[]) => void;
};

type DayKey = 'mon'|'tue'|'wed'|'thu'|'fri'|'sat'|'sun';
const days: DayKey[] = ["mon","tue","wed","thu","fri","sat","sun"];

function clampHours(n: number) {
  if (isNaN(n)) return 0;
  return Math.max(0, Math.min(24, Math.round(n*4)/4));
}
const getVal = (e: Entry, d: DayKey) => Number((e[d] as number | undefined) ?? 0);
const rowTotal = (e: Entry)=> days.reduce((a,d)=> a + getVal(e,d),0);
const colTotal = (entries: Entry[], d: DayKey)=> entries.reduce((a,e)=> a + getVal(e,d),0);
const weekTotal = (entries: Entry[]) => entries.reduce((a,e)=> a + rowTotal(e),0);

export default function TimesheetGrid({ entries, readOnly, onChange }: GridProps) {
  const totals = useMemo(()=> ({
    mon: colTotal(entries,"mon"),
    tue: colTotal(entries,"tue"),
    wed: colTotal(entries,"wed"),
    thu: colTotal(entries,"thu"),
    fri: colTotal(entries,"fri"),
    sat: colTotal(entries,"sat"),
    sun: colTotal(entries,"sun"),
    week: weekTotal(entries)
  }), [entries]);

  const update = (id: string, field: keyof Entry, value: any)=> {
    const next = entries.map(e => e.id === id ? { ...e, [field]: value } : e);
    onChange(next);
  };

  const addRow = ()=> onChange([...entries, { id: String(Date.now()), project: "", task: "" }]);
  const removeRow = (id: string)=> onChange(entries.filter(e => e.id !== id));

  return (
    <div className="overflow-x-auto border rounded-xl">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 dark:bg-slate-800">
          <tr className="text-left">
            <th className="p-3 w-40">Project</th>
            <th className="p-3 w-56">Task</th>
            {days.map(d => <th key={d} className="p-3 w-20 text-center capitalize">{d}</th>)}
            <th className="p-3 w-24 text-center">Total</th>
            <th className="p-3 w-12"></th>
          </tr>
        </thead>
        <tbody className="divide-y dark:divide-slate-800">
          {entries.map(e => (
            <tr key={e.id}>
              <td className="p-2">
                <input className="input" disabled={readOnly} value={e.project || ""}
                  onChange={ev=>update(e.id,"project",ev.target.value)} placeholder="Project ID or name"/>
              </td>
              <td className="p-2">
                <input className="input" disabled={readOnly} value={e.task || ""}
                  onChange={ev=>update(e.id,"task",ev.target.value)} placeholder="Task / description"/>
              </td>
              {days.map(d => (
                <td key={d} className="p-2">
                  <input type="number" step="0.25" min={0} max={24} disabled={readOnly}
                    className="input text-right"
                    value={(e[d] ?? "") as any}
                    onChange={ev=> update(e.id, d, clampHours(parseFloat(ev.target.value)))}/>
                </td>
              ))}
              <td className="p-2 text-center font-medium">{rowTotal(e).toFixed(2)}</td>
              <td className="p-2 text-center">
                {!readOnly && (<button onClick={()=>removeRow(e.id)} className="text-red-600 hover:underline text-xs">Del</button>)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className="bg-gray-50 dark:bg-slate-800 font-medium">
          <tr>
            <td className="p-3" colSpan={2}>
              {!readOnly && (<button onClick={addRow} className="btn-ghost border border-gray-200">+ Add row</button>)}
            </td>
            {days.map(d => <td key={d} className="p-3 text-center">{(totals as any)[d].toFixed(2)}</td>)}
            <td className="p-3 text-center">{totals.week.toFixed(2)}</td><td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
