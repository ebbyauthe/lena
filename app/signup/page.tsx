import Link from "next/link";
import { MarketingHeader } from "@/components/marketing-header";

export default function SignupPage() {
  return (
    <div className="min-h-screen">
      <MarketingHeader />
      <main className="mx-auto flex max-w-7xl items-center px-6 py-16 lg:px-10">
        <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="shell-card rounded-[2rem] p-8">
            <div className="rounded-[1.5rem] bg-white p-6">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-slate-700">Name</label>
                  <input
                    className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">School</label>
                  <input
                    className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                    placeholder="Your school"
                  />
                </div>
              </div>
              <label className="mt-5 block text-sm font-medium text-slate-700">Email</label>
              <input
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                placeholder="you@example.com"
              />
              <label className="mt-5 block text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                placeholder="Create a password"
              />
              <button className="mt-6 w-full rounded-full bg-[var(--primary)] px-5 py-3 font-semibold text-white">
                Create Account
              </button>
            </div>
          </section>

          <section className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
              Get started
            </p>
            <h1 className="mt-3 text-5xl font-semibold tracking-tight text-slate-950">
              Build your first course and turn notes into study tools today
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted">
              The first version is centered on the most useful student workflow: course creation,
              note entry, flashcard generation, pretests, and basic grade tracking.
            </p>
            <p className="mt-4 text-sm text-muted">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[var(--primary)]">
                Log in
              </Link>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
