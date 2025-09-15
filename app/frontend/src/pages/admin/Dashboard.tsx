import { Link } from "react-router-dom";
import StatCard from "../../components/admin/StatCard";
import BarChart from "../../components/admin/BarChart";
import { DASHBOARD } from "../../api/admin.mock";

export default function AdminDashboard() {
  const k = DASHBOARD.kpis;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-xl font-semibold">Admin — Dashboard</h1>
        <div className="text-sm text-muted">Last refreshed just now</div>
      </div>

      {/* KPIs */}
      <div className="grid md:grid-cols-4 gap-4">
        <Link to="/admin/timesheets/approvals" className="block focus:outline-none focus:ring-2 focus:ring-brand-600 rounded-xl">
          <StatCard title="Pending Approvals" value={k.pendingApprovals} hint="Awaiting manager/HR action" />
        </Link>
        <Link to="/admin/exits/board" className="block focus:outline-none focus:ring-2 focus:ring-brand-600 rounded-xl">
          <StatCard title="Exits in Progress" value={k.exitsInProgress} hint="Across all stages" />
        </Link>
        <StatCard title="Avg. Approval Time" value={k.avgApprovalTimeDays} suffix=" days" hint="Last 30 days" trend={DASHBOARD.trendCompliance} />
        <StatCard title="Timesheet Compliance" value={k.timesheetCompliancePct} suffix="%" hint="Employees who submitted on time" trend={DASHBOARD.trendCompliance} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Pending Timesheets */}
        <section className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-medium">Pending Timesheets</h2>
            <Link to="/admin/timesheets/approvals" className="text-sm text-brand-700 hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 dark:bg-slate-800/60">
                <tr>
                  <th className="text-left px-4 py-2 font-medium">Employee</th>
                  <th className="text-left px-4 py-2 font-medium">Week</th>
                  <th className="text-left px-4 py-2 font-medium">Project</th>
                  <th className="text-left px-4 py-2 font-medium">Hours</th>
                  <th className="text-left px-4 py-2 font-medium">Submitted</th>
                  <th className="text-left px-4 py-2 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-800">
                {DASHBOARD.pendingTimesheets.map(ts => (
                  <tr key={ts.id}>
                    <td className="px-4 py-2">{ts.employee}</td>
                    <td className="px-4 py-2">{ts.week}</td>
                    <td className="px-4 py-2">{ts.project || "—"}</td>
                    <td className="px-4 py-2">{ts.hours}</td>
                    <td className="px-4 py-2">{new Date(ts.submittedAt).toLocaleString()}</td>
                    <td className="px-4 py-2 text-right">
                      <Link className="btn text-xs" to="/admin/timesheets/approvals">Review</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Headcount */}
        <section className="card">
          <h2 className="font-medium mb-3">Headcount by Department</h2>
          <BarChart data={DASHBOARD.headcountByDept.map(d => ({ label: d.dept, value: d.count }))} />
        </section>
      </div>

      {/* Exits */}
      <section className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-medium">Exits — In Progress</h2>
          <Link to="/admin/exits/board" className="text-sm text-brand-700 hover:underline">Manage</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 dark:bg-slate-800/60">
              <tr>
                <th className="text-left px-4 py-2 font-medium">Employee</th>
                <th className="text-left px-4 py-2 font-medium">Last Day</th>
                <th className="text-left px-4 py-2 font-medium">Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-slate-800">
              {DASHBOARD.exits.map(ex => (
                <tr key={ex.id}>
                  <td className="px-4 py-2">{ex.employee}</td>
                  <td className="px-4 py-2">{new Date(ex.lastDay).toLocaleDateString()}</td>
                  <td className="px-4 py-2">{ex.stage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
