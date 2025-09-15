import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // If already signed in, take user to the correct area
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role === "user") nav("/dashboard", { replace: true });
    if (role === "admin") nav("/admin/dashboard", { replace: true });
  }, [nav]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      if (!email || !password) {
        toast.error("Please enter email and password");
        return;
      }
      // Fake UI auth (Phase 1). Store session and go to dashboard.
      localStorage.setItem("role", "user");
      localStorage.setItem("userEmail", email);
      toast.success("Signed in successfully");
      nav("/dashboard", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="bg-white rounded-2xl shadow-xl flex w-full max-w-4xl overflow-hidden">
        {/* Left section */}
        <div className="w-1/2 bg-gradient-to-b from-indigo-600 to-purple-700 text-white p-10 flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-6">HR System</h1>
          <h2 className="text-xl font-semibold mb-4">Employee Portal</h2>
          <p className="mb-6 text-sm">
            A single place for your time, performance and people operations.
          </p>
          <ul className="space-y-2 text-sm">
            <li>✔ Data security & privacy</li>
            <li>✔ Frictionless onboarding</li>
            <li>✔ Timesheets & approvals</li>
            <li>✔ Performance snapshots</li>
            <li>✔ Exit workflow & assets</li>
          </ul>
        </div>

        {/* Right section */}
        <div className="w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-6">Welcome back</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Work Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                autoComplete="username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500"
                autoComplete="current-password"
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <a href="#" className="text-indigo-600 hover:underline">
                Forgot password?
              </a>
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <p className="mt-6 text-xs text-gray-500">
            By continuing you agree to our Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
