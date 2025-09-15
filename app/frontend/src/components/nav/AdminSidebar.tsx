import { NavLink } from "react-router-dom";
import { LayoutDashboard, CheckSquare, Users, FolderCog, Settings, GitFork, ClipboardList, LineChart, Waypoints } from "lucide-react";

/**
 * AdminSidebar
 * - Adds Employee List under Dashboard
 * - Adds People Config under Configuration
 * - Exports both named and default to avoid import style issues
 */
export function AdminSidebar() {
  const item = (to: string, label: string, icon?: React.ReactNode) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 rounded-md px-3 py-2 text-sm transition
         ${isActive ? "bg-primary/10 text-primary" : "text-gray-700 hover:bg-gray-100"}`
      }
    >
      {icon}{label}
    </NavLink>
  );

  return (
    <aside className="w-60 border-r bg-white flex flex-col gap-2 p-3">
      <div className="text-xs font-semibold text-gray-500 px-3 mt-2">ADMIN</div>
      {item("/admin/dashboard", "Dashboard", <LayoutDashboard size={18} />)}
      {item("/admin/employees", "Employee List", <Users size={18} />)} {/* NEW */}
      {item("/admin/approvals", "Approvals", <CheckSquare size={18} />)}
      {item("/admin/clients", "Clients", <Users size={18} />)}
      {item("/admin/assets", "Assets", <FolderCog size={18} />)}

      <div className="text-xs font-semibold text-gray-500 px-3 mt-4">CONFIGURATION</div>
      {item("/admin/config/timesheets", "Timesheet Config", <ClipboardList size={18} />)}
      {item("/admin/reports/timesheets", "Timesheet Reports", <LineChart size={18} />)}
      {item("/admin/config/org", "Org Chart Config", <GitFork size={18} />)}
      {item("/admin/config/performance", "Performance Config", <Settings size={18} />)}
      {item("/admin/config/exit", "Exit Workflow Config", <Waypoints size={18} />)}
      {item("/admin/config/people", "People Config", <Settings size={18} />)} {/* NEW */}

      <div className="mt-auto" />
      {item("/admin/logout", "Logout")}
    </aside>
  );
}
export default AdminSidebar;
