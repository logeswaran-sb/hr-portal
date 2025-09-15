import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Settings, User } from "lucide-react";
import LogoutDialog from "./LogoutDialog";
import { useNavigate } from "react-router-dom";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  async function handleLogout() {
    setLoading(true);
    try {
      localStorage.removeItem("user");
      await new Promise((r) => setTimeout(r, 500));
      navigate("/logout");
    } finally {
      setLoading(false);
      setConfirmOpen(false);
    }
  }

  return (
    <div className="relative" ref={ref}>
      <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition"
        onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open}>
        <div className="h-8 w-8 rounded-full bg-brand-600 text-white grid place-items-center text-sm font-semibold">HR</div>
        <ChevronDown className="h-4 w-4 opacity-70" />
      </button>

      {open && (
        <div role="menu" className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-slate-900 shadow-xl border dark:border-slate-800 overflow-hidden z-40">
          <div className="px-3 py-2 text-xs text-muted">Signed in as</div>
          <div className="px-3 pb-2 text-sm font-medium">you@company.com</div>
          <div className="h-px bg-gray-200 dark:bg-slate-800" />
          <button className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-slate-800 flex items-center gap-2"><User className="h-4 w-4" /> My Profile</button>
          <button className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-slate-800 flex items-center gap-2"><Settings className="h-4 w-4" /> Settings</button>
          <div className="h-px bg-gray-200 dark:bg-slate-800" />
          <button className="w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-slate-800 flex items-center gap-2 text-rose-600"
            onClick={() => { setOpen(false); setConfirmOpen(true); }}><LogOut className="h-4 w-4" /> Logout</button>
        </div>
      )}

      <LogoutDialog open={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={handleLogout} loading={loading} />
    </div>
  );
}
