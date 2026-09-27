import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import Spinner from "../components/Spinner";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    if (!password.trim()) return;

    try {
      setIsLoading(true);
      if (password !== confirmPassword) {
        setError("Password do not match");
        toast.error("Passwords do not match");
        return;
      }
      await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, {
        email,
        password,
      });
      navigate("/login");
      setEmail("");
      setPassword("");
      setconfirmPassword("");
      toast.success("Account created");
    } catch (error) {
      const message = error.response?.data?.message ?? error.message;
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10 sm:px-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center"><a href="/login" className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-lg font-bold text-white shadow-sm">N</a><p className="text-sm font-semibold text-indigo-600">Start fresh</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Create your account</h1><p className="mt-2 text-sm text-slate-500">A better home for all your thoughts.</p></div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
          {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Email
            </label>
            <input
              value={email}
              disabled={isLoading}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="evan@test.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:opacity-60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Password
            </label>
            <input
              value={password}
              disabled={isLoading}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:opacity-60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Confirm Password
            </label>
            <input
              value={confirmPassword}
              disabled={isLoading}
              onChange={(e) => setconfirmPassword(e.target.value)}
              type="password"
              placeholder="Confirm password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:opacity-60"
            />
          </div>
          <button
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? <><Spinner className="h-4 w-4" /> Creating account...</> : "Create account"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <a className="font-semibold text-indigo-600 hover:text-indigo-700" href="/login">Sign in</a></p>
      </div>
      </div>
    </main>
  );
}
