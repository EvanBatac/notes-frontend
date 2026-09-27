import axios from "axios";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import Spinner from "../components/Spinner";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim()) return;
    if (!password.trim()) return;
    try {
      setIsLoading(true);
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, {
        email,
        password,
      });
      login(res.data.token);
      navigate("/notes");
      setEmail("");
      setPassword("");
      toast.success("Welcome back");
    } catch (error) {
      const message = error.response?.data?.message ?? error.message;
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <main className="flex min-h-screen bg-slate-950">
      <div className="hidden w-1/2 flex-col justify-between bg-linear-to-br from-indigo-600 via-indigo-700 to-slate-950 p-10 text-white lg:flex xl:p-16">
        <div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-bold text-indigo-700">N</div><span className="text-lg font-bold">Notely</span></div>
        <div className="max-w-md"><p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-200">A calmer way to think</p><h2 className="text-5xl font-bold leading-tight tracking-tight">Make space for the ideas that matter.</h2><p className="mt-6 text-lg leading-8 text-indigo-100">Keep your thoughts organized, accessible, and ready when inspiration strikes.</p></div>
        <p className="text-sm text-indigo-200">Simple notes. Clear mind.</p>
      </div>
      <div className="flex w-full items-center justify-center bg-slate-50 px-4 py-10 sm:px-8 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-lg font-bold text-white">N</div></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
          <p className="mb-2 text-sm font-semibold text-indigo-600">Welcome back</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">Sign in to Notely</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">Your notes are waiting for you.</p>
          {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Email
              </label>
              <input
                type="email"
                value={email}
                disabled={isLoading}
                placeholder="evan@gmail.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:opacity-60"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                Password
              </label>
              <input
                type="password"
                value={password}
                disabled={isLoading}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:opacity-60"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? <><Spinner className="h-4 w-4" /> Signing in...</> : "Sign in"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">New to Notely? <a className="font-semibold text-indigo-600 hover:text-indigo-700" href="/register">Create an account</a></p>
          </div>
        </div>
      </div>
    </main>
  );
}
