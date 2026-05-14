import Link from "next/link";
import { MarketingHeader } from "@/components/marketing-header";

export default function LoginPage() {
  return (
    <div className="min-h-screen">
      <MarketingHeader />
      <main className="mx-auto flex max-w-7xl flex-1 items-center px-6 py-16 lg:px-10">
        <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
              Welcome back
            </p>
            <h1 className="mt-3 text-5xl font-semibold tracking-tight text-slate-950">
              Log in to keep your courses, notes, and progress moving
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted">
              This starter includes email/password and Google sign-in placeholders so you can wire
              Supabase Auth next without reworking the UI.
            </p>
          </section>

          <section className="shell-card rounded-[2rem] p-8">
            <div className="rounded-[1.5rem] bg-white p-6">
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                placeholder="you@example.com"
              />
              <label className="mt-5 block text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                placeholder="Enter your password"
              />
              <button className="mt-6 w-full rounded-full bg-[var(--primary)] px-5 py-3 font-semibold text-white">
                Log In
              </button>
              <button className="mt-3 w-full rounded-full border border-slate-200 bg-slate-50 px-5 py-3 font-semibold text-slate-800">
                Continue with Google
              </button>
            </div>
            <p className="mt-5 text-center text-sm text-muted">
              Need an account?{" "}
              <Link href="/signup" className="font-semibold text-[var(--primary)]">
                Create one
              </Link>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
