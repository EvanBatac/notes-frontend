import { Link } from "react-router-dom";

const features = [
  {
    icon: "✦",
    title: "Capture without friction",
    description: "Turn passing thoughts into notes before they disappear.",
  },
  {
    icon: "⌁",
    title: "Keep everything close",
    description: "Your ideas stay organized in one calm, focused workspace.",
  },
  {
    icon: "↗",
    title: "Pick up anytime",
    description: "Return to your notes whenever inspiration finds you.",
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-lg font-bold text-white shadow-sm">
            N
          </span>
          <span className="text-lg font-bold tracking-tight">Notely</span>
        </Link>
        <div className="flex items-center gap-3 text-sm font-semibold">
          <Link
            to="/login"
            className="rounded-lg px-3 py-2 text-slate-600 transition hover:bg-white hover:text-slate-900"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="rounded-lg bg-slate-900 px-4 py-2.5 text-white shadow-sm transition hover:bg-indigo-600"
          >
            Get started
          </Link>
        </div>
      </nav>

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pb-28 lg:pt-24">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-indigo-600">
            A calmer way to think
          </p>
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Make space for the ideas that matter.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
            Notely gives your thoughts a simple, beautiful home so you can
            capture more, remember everything, and focus on what comes next.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
            >
              Start writing free <span className="ml-2 text-lg">→</span>
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600"
            >
              I already have an account
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-400">Simple notes. Clear mind.</p>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:justify-self-end">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-200/60 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-sky-200/70 blur-3xl" />
          <div className="relative rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-300/50 sm:p-6">
            <div className="rounded-2xl bg-slate-950 p-6 text-white sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
                    Your workspace
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">A place for clear thinking.</h2>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-xl">
                  ✦
                </span>
              </div>
              <div className="mt-8 space-y-3">
                <div className="rounded-xl bg-white/10 p-4">
                  <div className="h-2.5 w-2/5 rounded-full bg-indigo-300" />
                  <div className="mt-3 h-2 w-4/5 rounded-full bg-white/20" />
                  <div className="mt-2 h-2 w-3/5 rounded-full bg-white/10" />
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <div className="h-2.5 w-1/2 rounded-full bg-sky-300" />
                  <div className="mt-3 h-2 w-3/4 rounded-full bg-white/20" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between px-2 pb-1 pt-5 text-xs font-semibold text-slate-400">
              <span>Capture what matters</span>
              <span className="text-indigo-600">Notely</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:grid-cols-3 sm:px-8 lg:px-10">
          {features.map((feature) => (
            <div key={feature.title}>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-lg font-bold text-indigo-600">
                {feature.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900">{feature.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
