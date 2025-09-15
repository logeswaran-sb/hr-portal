import { useEffect, useMemo, useState } from "react";
import { listHistory, type HistoryRow } from "../../api/history.mock";
import StatusPill from "../../components/StatusPill";

export default function TimesheetHistory() {
  const [rows, setRows] = useState<HistoryRow[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<""|"draft"|"submitted"|"approved"|"rejected">("");
  const [loading, setLoading] = useState(true);

  useEffect(()=>{ listHistory().then((d)=> { setRows(d); setLoading(false); }); }, []);

  const filtered = useMemo(()=> 
    rows.filter(r => (status ? r.status===status : true) && (r.weekStartISO.includes(query) || r.id.includes(query)))
  , [rows, status, query]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Timesheet — Submission History</h1>
        <div className="flex gap-2">
          <input className="input w-56" placeholder="Search week (YYYY-MM-DD)" value={query} onChange={e=>setQuery(e.target.value)}/>
          <select className="input w-40" value={status} onChange={e=>setStatus(e.target.value as any)}>
            <option value="">All statuses</option>
            <option value="draft">Draft</option>
            <option value="submitted">Submitted</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 dark:bg-slate-800 text-left">
            <tr>
              <th className="p-3">Week</th>
              <th className="p-3">Submitted At</th>
              <th className="p-3 text-right">Total Hours</th>
              <th className="p-3">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-slate-800">
            {loading ? (
              <tr><td className="p-4 text-muted" colSpan={5}>Loading…</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td className="p-4 text-muted" colSpan={5}>No rows.</td></tr>
            ) : filtered.map(r => (
              <tr key={r.id}>
                <td className="p-3 font-medium">{r.weekStartISO}</td>
                <td className="p-3">{r.submittedAt ? new Date(r.submittedAt).toLocaleString() : "—"}</td>
                <td className="p-3 text-right">{r.totalHours.toFixed(2)}</td>
                <td className="p-3"><StatusPill status={r.status}/></td>
                <td className="p-3 text-right">
                  <a className="text-brand-700 hover:underline" href={`/timesheets/week?start=${r.weekStartISO}`}>View</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
