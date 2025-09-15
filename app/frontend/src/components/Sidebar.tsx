import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Clock3, History, GitBranch, Trophy,
  Users, ShieldCheck, Settings, ClipboardList, Sun, Moon, ChevronLeft, ChevronRight
} from "lucide-react";
import { getTheme, setTheme } from "../lib/theme";

type Item = { to: string; label: string; icon: React.ElementType };

const userItems: Item[] = [
  { to: "/timesheets/week", label: "Timesheet", icon: Clock3 },
  { to: "/timesheets/history", label: "History", icon: History },
  { to: "/org-chart", label: "Org Chart", icon: GitBranch },
  { to: "/performance", label: "Performance", icon: Trophy },
  { to: "/exit/submit", label: "Exit", icon: ClipboardList },
];

const adminItems: Item[] = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/timesheets/approvals", label: "Approvals", icon: ClipboardList },
  { to: "/admin/people", label: "People", icon: Users },
  { to: "/admin/access", label: "Access", icon: ShieldCheck },
  { to: "/admin/settings/timesheets", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setThemeState] = useState(getTheme());
  const { pathname } = useLocation();

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setThemeState(next);
    setTheme(next);
  };

  const Section = ({ title, items }: { title: string; items: Item[] }) => (
    <div>
      {!collapsed && <div className="text-xs uppercase tracking-wider text-gray-400 dark:text-gray-500 px-3 mb-2">{title}</div>}
      <ul className="space-y-1">
        {items.map(({ to, label, icon: Icon }) => {
          const active = pathname.startsWith(to);
          return (
            <li key={to}>
              <Link
                to={to}
                className={[
                  "flex items-center gap-3 rounded-lg px-3 py-2 transition",
                  active
                    ? "bg-brand-50 text-brand-700 dark:bg-slate-800 dark:text-white"
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-800"
                ].join(" ")}
                title={collapsed ? label : undefined}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <aside className={[
      "h-screen sticky top-0 border-r bg-white dark:bg-slate-900 dark:border-slate-800 shrink-0",
      collapsed ? "w-[72px]" : "w-64"
    ].join(" ")}>
      <div className="flex items-center justify-between px-3 py-3 border-b dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-brand-600 text-white grid place-items-center font-semibold">HR</div>
          {!collapsed && <div className="font-semibold">HR System</div>}
        </div>
        <button onClick={() => setCollapsed(!collapsed)} className="p-2 rounded hover:bg-gray-100 dark:hover:bg-slate-800" title={collapsed ? "Expand" : "Collapse"}>
          {collapsed ? <ChevronRight className="h-5 w-5"/> : <ChevronLeft className="h-5 w-5"/>}
        </button>
      </div>

      <div className="px-3 py-4 space-y-6">
        <Section title="User" items={userItems} />
        <Section title="Admin" items={adminItems} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t dark:border-slate-800 p-3">
        <button onClick={toggleTheme} className="flex items-center gap-2 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-800 px-3 py-2 rounded-lg w-full">
          {theme === "dark" ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
          {!collapsed && <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>}
        </button>
      </div>
    </aside>
  );
}
