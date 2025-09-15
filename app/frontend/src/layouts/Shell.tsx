import { Outlet, NavLink } from "react-router-dom";
import { Clock3, History, Users, LayoutDashboard, Shield, Trophy, LogOut as ExitIcon, Network } from "lucide-react";
import UserMenu from "../components/UserMenu";

export default function Shell() {
  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      <aside className="w-64 hidden md:block border-r dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="px-4 h-14 flex items-center gap-2 border-b dark:border-slate-800">
          <div className="h-8 w-8 rounded-lg bg-brand-600 text-white grid place-items-center text-sm font-semibold">HR</div>
          <div className="font-semibold">HR System</div>
        </div>
        <nav className="p-2 text-sm">
          <div className="px-2 text-xs uppercase tracking-wide text-muted mt-2 mb-1">User</div>
          <Item to="/timesheets/week" icon={<Clock3 className='icon'/>} label="Timesheet" />
          <Item to="/timesheets/history" icon={<History className='icon'/>} label="History" />
          <Item to="/org-chart" icon={<Network className='icon'/>} label="Org Chart" />
          <Item to="/performance" icon={<Trophy className='icon'/>} label="Performance" />
          <Item to="/exit/submit" icon={<ExitIcon className='icon'/>} label="Exit" />

          <div className="px-2 text-xs uppercase tracking-wide text-muted mt-4 mb-1">Admin</div>
          <Item to="/admin/dashboard" icon={<LayoutDashboard className='icon'/>} label="Dashboard" />
          <Item to="/admin/approvals" icon={<Shield className='icon'/>} label="Approvals" />
          <Item to="/admin/people" icon={<Users className='icon'/>} label="People" />
        </nav>
      </aside>

      <section className="flex-1 min-w-0">
        <header className="h-14 border-b dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur flex items-center justify-between px-4">
          <div className="font-medium">
            HR System<span className="ml-1 text-xs text-muted">Phase 1</span>
          </div>
          <UserMenu />
        </header>

        <main className="p-6"><Outlet /></main>
      </section>
    </div>
  );
}

function Item({to, icon, label}:{to:string; icon:React.ReactNode; label:string}) {
  return (
    <NavLink to={to} className={({isActive}) =>
      `flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 
       ${isActive ? "bg-gray-100 dark:bg-slate-800 font-medium" : ""}`
    }>
      {icon} {label}
    </NavLink>
  );
}
