import { useState } from "react";
import { Mail, Lock, LogIn, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

/**
 * Admin Login — centered version
 * - No SSO buttons
 * - No right-side Operational Overview
 * - Same components/behavior as earlier modern design
 */
export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email || !password) {
      setError("Please enter your admin email and password.");
      return;
    }
    // UI-only: fake work then go to dashboard
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/admin/dashboard");
    }, 500);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* soft background accents (match user portal aesthetics) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl opacity-30 bg-brand-500/30" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl opacity-30 bg-sky-500/30" />
      </div>

      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="flex items-center gap-2 mb-6">
          <div className="h-9 w-9 rounded-xl grid place-items-center bg-brand-600 text-white shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold leading-none">HR System</div>
            <div className="text-xs text-muted">Admin Portal</div>
          </div>
        </div>

        <div className="rounded-2xl border dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur shadow-xl p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="text-sm text-muted mb-6">Sign in to manage approvals, exits, access, and more.</p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="label">Admin Email</label>
              <div className="relative">
                <Mail className="h-4 w-4 absolute left-3 top-3 text-muted" />
                <input
                  className="input pl-9"
                  type="email"
                  placeholder="admin@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock className="h-4 w-4 absolute left-3 top-3 text-muted" />
                <input
                  className="input pl-9 pr-24"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="absolute right-2 top-1.5 text-xs px-2 py-1 rounded-md bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700"
                  onClick={() => setShowPw(!showPw)}
                >
                  {showPw ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e)=>setRemember(e.target.checked)}
                />
                Remember me
              </label>
              <a href="#" className="text-sm text-brand-700 hover:underline">Forgot password?</a>
            </div>

            {error && (
              <div className="text-sm rounded-md border border-rose-300 text-rose-700 dark:border-rose-800 dark:text-rose-300 bg-rose-50/80 dark:bg-rose-900/20 px-3 py-2">
                {error}
              </div>
            )}

            <button className="btn-primary w-full flex items-center justify-center gap-2" disabled={loading}>
              <LogIn className="h-4 w-4" />
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
