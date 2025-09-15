import { LogOut } from "lucide-react";
import { useEffect } from "react";

type Props = { open: boolean; onClose: () => void; onConfirm: () => Promise<void> | void; loading?: boolean; };

export default function LogoutDialog({ open, onClose, onConfirm, loading }: Props) {
  useEffect(() => {
    function onEsc(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    if (open) window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-[92%] max-w-md rounded-2xl bg-white dark:bg-slate-900 shadow-2xl border dark:border-slate-800 p-6">
        <div className="flex items-start gap-3">
          <div className="h-11 w-11 rounded-xl bg-rose-600/10 text-rose-600 grid place-items-center"><LogOut /></div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold">Sign out?</h3>
            <p className="text-sm text-muted">You will be redirected to the login page. Any unsaved changes will be lost.</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button className="btn" onClick={onClose} disabled={!!loading}>Cancel</button>
          <button className="btn-primary" onClick={() => onConfirm()} disabled={!!loading}>{loading ? "Signing out…" : "Logout"}</button>
        </div>
      </div>
    </div>
  );
}
