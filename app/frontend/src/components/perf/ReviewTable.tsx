import StatusPill from "./StatusPill";
import type { ReviewTopic } from "../../api/performance.mock";

export default function ReviewTable({ rows }: { rows: ReviewTopic[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border dark:border-slate-800">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 dark:bg-slate-800/60">
          <tr>
            <th className="text-left px-4 py-2 font-medium">Performance Topics</th>
            <th className="text-left px-4 py-2 font-medium">Manager Remarks</th>
            <th className="text-left px-4 py-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y dark:divide-slate-800">
          {rows.map(r => (
            <tr key={r.id}>
              <td className="px-4 py-2">{r.topic}</td>
              <td className="px-4 py-2 text-muted">{r.managerRemarks || "—"}</td>
              <td className="px-4 py-2"><StatusPill value={r.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
