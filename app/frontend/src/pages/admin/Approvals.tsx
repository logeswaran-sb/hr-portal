import { useMemo, useState } from "react";
import { Check, X, Clock3, Users, Filter } from "lucide-react";
import { toast } from "sonner";

/**
 * Admin Approvals
 * - Lists pending items (timesheets & exits) that require admin action
 * - Simple, client-side mock with Approve / Reject interactions
 * - Designed to be replaced with real API calls later
 */

type ApprovalType = "Timesheet" | "Exit";

export type ApprovalItem = {
  id: string;
  type: ApprovalType;
  employee: string;
  week?: string;        // only for timesheets
  project?: string;     // only for timesheets
  hours?: number;       // only for timesheets
  submittedAt: string;
  status: "Pending" | "Approved" | "Rejected";
};

const MOCK_ITEMS: ApprovalItem[] = [
  {
    id: "A-1001",
    type: "Timesheet",
    employee: "Ravi Kumar",
    week: "2025-08-25 → 2025-08-31",
    project: "P-100 / UI",
    hours: 40,
    submittedAt: "2025-09-01 03:03",
    status: "Pending",
  },
  {
    id: "A-1002",
    type: "Timesheet",
    employee: "Sana Ali",
    week: "2025-08-25 → 2025-08-31",
    project: "OrgChart",
    hours: 38,
    submittedAt: "2025-09-01 04:15",
    status: "Pending",
  },
  {
    id: "A-2001",
    type: "Exit",
    employee: "Leo Tan",
    submittedAt: "2025-09-02 11:10",
    status: "Pending",
  },
];

export default function Approvals() {
  const [items, setItems] = useState<ApprovalItem[]>(MOCK_ITEMS);
  const [filter, setFilter] = useState<"All" | ApprovalType>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return items.filter((i) => {
      const matchesType = filter === "All" ? true : i.type === filter;
      const matchesSearch = (
        `${i.employee} ${i.type} ${i.week ?? ""} ${i.project ?? ""}`
      )
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [items, filter, search]);

  const stats = useMemo(() => {
    const pending = items.filter((i) => i.status === "Pending").length;
    const timesheets = items.filter((i) => i.type === "Timesheet").length;
    const exits = items.filter((i) => i.type === "Exit").length;
    return { pending, timesheets, exits };
  }, [items]);

  function handleAction(id: string, action: "Approved" | "Rejected") {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: action } : i))
    );
    toast.success(
      action === "Approved" ? "Approved successfully" : "Rejected successfully"
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-semibold">Admin — Approvals</h1>
        <p className="text-sm text-muted">
          Review and take action on submitted timesheets and active exit requests.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <Clock3 className="h-5 w-5 text-indigo-500" />
            <div>
              <div className="text-sm text-muted">Pending items</div>
              <div className="text-2xl font-semibold">{stats.pending}</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-indigo-500" />
            <div>
              <div className="text-sm text-muted">Timesheets</div>
              <div className="text-2xl font-semibold">{stats.timesheets}</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-indigo-500" />
            <div>
              <div className="text-sm text-muted">Exits</div>
              <div className="text-2xl font-semibold">{stats.exits}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border p-4">
        <div className="flex flex-col md:flex-row gap-3 items-center">
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="h-4 w-4 text-muted" />
            <span className="text-sm text-muted">Filter:</span>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            {(["All", "Timesheet", "Exit"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={
                  "px-3 py-1.5 rounded-lg border text-sm " +
                  (filter === t
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "hover:bg-gray-50")
                }
              >
                {t}
              </button>
            ))}
          </div>
          <div className="ml-auto w-full md:w-64">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employee, project…"
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Type</th>
              <th className="px-4 py-2">Employee</th>
              <th className="px-4 py-2">Week / Detail</th>
              <th className="px-4 py-2">Project</th>
              <th className="px-4 py-2">Hours</th>
              <th className="px-4 py-2">Submitted</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-10 text-center text-muted">
                  No items to show.
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.id} className="border-t">
                  <td className="px-4 py-2">{row.id}</td>
                  <td className="px-4 py-2">{row.type}</td>
                  <td className="px-4 py-2">{row.employee}</td>
                  <td className="px-4 py-2">{row.week ?? "-"}</td>
                  <td className="px-4 py-2">{row.project ?? "-"}</td>
                  <td className="px-4 py-2">{row.hours ?? "-"}</td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    {row.submittedAt}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={
                        "rounded-full px-2.5 py-0.5 text-xs " +
                        (row.status === "Pending"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : row.status === "Approved"
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : "bg-rose-50 text-rose-700 border border-rose-200")
                      }
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    {row.status === "Pending" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAction(row.id, "Approved")}
                          className="inline-flex items-center gap-1 rounded-lg bg-green-600 text-white px-2.5 py-1.5 text-xs hover:bg-green-700"
                        >
                          <Check className="h-4 w-4" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleAction(row.id, "Rejected")}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-600 text-white px-2.5 py-1.5 text-xs hover:bg-rose-700"
                        >
                          <X className="h-4 w-4" />
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
