import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout(){
  const nav = useNavigate();

  useEffect(() => {
    // Clear all session info
    localStorage.removeItem("role");
    localStorage.removeItem("userEmail");
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white p-10 rounded-2xl shadow-md max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">You've been signed out</h1>
        <p className="text-sm text-gray-500 mb-6">
          Your session has ended. Click below to return to login.
        </p>
        <button
          onClick={() => nav("/login", { replace: true })}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}
