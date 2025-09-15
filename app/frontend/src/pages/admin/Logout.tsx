import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Admin Logout
 * Clears temporary admin flag and offers a way back to /admin/login.
 */
export default function AdminLogout() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("admin_auth");
    // If you also use any other admin-specific keys, clear them here.
    // e.g., localStorage.removeItem("admin_token")
  }, []);

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm w-full max-w-md text-center">
        <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-indigo-100 text-indigo-700 grid place-items-center font-semibold">
          ⎋
        </div>
        <h1 className="text-xl font-semibold text-slate-900 mb-2">You’ve been signed out</h1>
        <p className="text-slate-500 mb-6">Your admin session has ended.</p>
        <button
          onClick={() => navigate("/admin/login", { replace: true })}
          className="inline-flex items-center justify-center px-4 h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
        >
          Back to login
        </button>
      </div>
    </div>
  );
}