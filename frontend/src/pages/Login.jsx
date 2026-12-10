import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectFor = (role) => {
    const from = location.state?.from;
    if (from && !(from === "/consultation" && role !== "user")) return from;
    if (role === "admin") return "/admin/dashboard";
    if (role === "adviser") return "/adviser/dashboard";
    return "/user/dashboard";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const email = form.email.trim().toLowerCase();
    if (!email || !form.password) {
      setError("Please enter your email and password");
      return;
    }
    setLoading(true);
    try {
      const user = await login({ email, password: form.password });
      navigate(redirectFor(user.role));
    } catch (err) {
      if (!err.response) {
        setError("Unable to reach the server. Please check that the backend is running.");
      } else {
        setError(err.response?.data?.message || "Invalid email or password");
      }
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (email, password) => {
    setError("");
    setForm({ email, password });
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white shadow-sm border border-gray-100 rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Login to continue</h1>
        <p className="text-sm text-gray-500 mb-6">Login to continue with your free consultation.</p>

        {error && <div className="mb-4 text-sm bg-red-50 text-red-600 px-3 py-2 rounded-md">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-6">
          Don't have an account? <Link to="/register" className="text-primary-600 font-medium">Register</Link>
        </p>

        <div className="mt-6 text-xs text-gray-500 border-t pt-4 space-y-2">
          <p className="font-medium text-gray-600">Demo accounts (development only — click to fill):</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fillDemo("user@foodawareness.com", "User@123")}
              className="px-2.5 py-1 rounded border border-gray-200 hover:bg-primary-50 hover:text-primary-700"
            >
              Demo User
            </button>
            <button
              type="button"
              onClick={() => fillDemo("priya.adviser@foodawareness.com", "Adviser@123")}
              className="px-2.5 py-1 rounded border border-gray-200 hover:bg-primary-50 hover:text-primary-700"
            >
              Demo Adviser
            </button>
            <button
              type="button"
              onClick={() => fillDemo("admin@foodawareness.com", "Admin@123")}
              className="px-2.5 py-1 rounded border border-gray-200 hover:bg-primary-50 hover:text-primary-700"
            >
              Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
