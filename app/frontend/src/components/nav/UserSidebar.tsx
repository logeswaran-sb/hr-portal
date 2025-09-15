import { NavLink } from "react-router-dom";
import { LayoutDashboard, Clock3, History, GitBranch, Trophy, LogOut } from "lucide-react";

const item = (to: string, label: string, Icon: any) => (
  <NavLink
    key={to}
    to={to}
    className={({ isActive }) =>
      "flex items-center gap-2 px-3 py-2 rounded-md text-sm " +
      (isActive ? "bg-brand-50 text-brand-700 dark:bg-slate-800" : "hover:bg-gray-100 dark:hover:bg-slate-800")
    }
  >
    <Icon className="h-4 w-4" />
    <span>{label}</span>
  </NavLink>
);

export default function UserSidebar() {
  return (
    <aside className="w-56 shrink-0 p-3 pt-4 border-r dark:border-slate-800">
      <div className="text-xs font-semibold text-muted px-2 mb-2">USER</div>
      <nav className="space-y-1">
        {item("/dashboard", "Dashboard", LayoutDashboard)}
        {item("/timesheets/week", "Timesheet", Clock3)}
        {item("/timesheets/history", "History", History)}
        {item("/org-chart", "Org Chart", GitBranch)}
        {item("/performance", "Performance", Trophy)}
        {item("/exit/submit", "Exit", LogOut)}
      </nav>
    </aside>
  );
}
