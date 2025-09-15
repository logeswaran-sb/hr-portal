import { useMemo, useState } from "react";

type Row = {
  employee: string;
  week: string;
  project: string;
  task: string;
  hours: number;
  status: "submitted" | "approved" | "rejected";
};

const demo: Row[] = [
  { employee: "Ravi Kumar", week: "2025-09-01", project: "P-100", task: "UI", hours: 32, status: "submitted" },
  { employee: "Sana Ali", week: "2025-09-01", project: "API", task: "Integration", hours: 38, status: "approved" },
  { employee: "Leo Tan", week: "2025-08-25", project: "OrgChart", task: "Graph", hours: 40, status: "approved" },
  { employee: "Kim Young", week: "2025-08-25", project: "P-200", task: "Testing", hours: 22, status: "rejected" },
];

export default function TimesheetReports() {
  const [q, setQ] = useState("");
  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return demo;
    return demo.filter(r =>
      [r.employee, r.project, r.task, r.week, r.status].some(v => String(v).toLowerCase().includes(query))
    );
  }, [q]);

  const total = rows.reduce((a, r) => a + r.hours, 0);

  const exportCsv = () => {
    const header = ["Employee", "Week", "Project", "Task", "Hours", "Status"];
    const body = rows.map(r => [r.employee, r.week, r.project, r.task, r.hours, r.status]);
    const csv = [header, ...body].map(line => line.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "timesheet-report.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Timesheet — Reports</h1>
          <p className="text-muted text-sm">Quick search and CSV export of weekly submissions.</p>
        </div>
        <div className="flex gap-2">
          <input
            value={q}
            onChange={(e)=>setQ(e.target.value)}
            placeholder="Search employee, project, status..."
            className="border rounded-md px-3 py-2 text-sm w-72"
          />
          <button onClick={exportCsv} className="px-3 py-2 bg-indigo-600 text-white rounded-md text-sm">
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-2 text-left">Employee</th>
              <th className="px-4 py-2 text-left">Week</th>
              <th className="px-4 py-2 text-left">Project</th>
              <th className="px-4 py-2 text-left">Task</th>
              <th className="px-4 py-2 text-right">Hours</th>
              <th className="px-4 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i} className="border-t">
                <td className="px-4 py-2">{r.employee}</td>
                <td className="px-4 py-2">{r.week}</td>
                <td className="px-4 py-2">{r.project}</td>
                <td className="px-4 py-2">{r.task}</td>
                <td className="px-4 py-2 text-right">{r.hours.toFixed(2)}</td>
                <td className="px-4 py-2 capitalize">{r.status}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-50 border-t">
            <tr>
              <td className="px-4 py-2 font-medium" colSpan={4}>Total</td>
              <td className="px-4 py-2 text-right font-semibold">{total.toFixed(2)}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
