import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Central Logout page used by route import: `import Logout from "./pages/Logout";`
 * Clears session markers and returns the user to /login.
 */
export default function Logout(){
  const nav = useNavigate();

  useEffect(() => {
    // Clear session info (both local & session just in case)
    try {
      localStorage.removeItem("role");
      localStorage.removeItem("userEmail");
      sessionStorage.removeItem("role");
      sessionStorage.removeItem("userEmail");
    } catch {}
  }, []);

  const backToLogin = () => {
    try {
      localStorage.removeItem("role");
      localStorage.removeItem("userEmail");
      sessionStorage.removeItem("role");
      sessionStorage.removeItem("userEmail");
    } catch {}
    nav("/login", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white p-10 rounded-2xl shadow-md max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">You've been signed out</h1>
        <p className="text-sm text-gray-500 mb-6">
          Your session has ended. Click below to return to login.
        </p>
        <button
          onClick={backToLogin}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}
