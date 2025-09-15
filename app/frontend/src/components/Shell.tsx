import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
export default function Shell() {
  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white dark:bg-slate-900 border-b dark:border-slate-800 flex items-center">
          <div className="container-page flex items-center justify-between">
            <div className="font-medium">HR System</div>
            <div className="text-sm text-muted">Phase 1</div>
          </div>
        </header>
        <main className="container-page"><Outlet /></main>
      </div>
    </div>
  );
}