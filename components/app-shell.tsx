"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { appNav } from "@/lib/mock-data";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <div className="mx-auto grid min-h-screen max-w-7xl gap-6 px-4 py-4 lg:grid-cols-[260px_minmax(0,1fr)] lg:px-6">
        <aside className="shell-card hidden rounded-[2rem] p-5 lg:flex lg:flex-col">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary)] font-semibold text-white">
              LN
            </div>
            <div>
              <p className="font-semibold lowercase">lena</p>
              <p className="text-sm text-muted">Student workspace</p>
            </div>
          </div>

          <nav className="space-y-2">
            {appNav.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-[var(--primary)] text-white shadow-lg shadow-blue-500/25"
                      : "text-slate-700 hover:bg-white/75"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mesh-panel mt-auto rounded-[1.5rem] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--primary)]">
              AI Suggestion
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              Review biology flashcards for 15 minutes before taking the next pretest.
            </p>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-4">
          <header className="shell-card flex items-center justify-between rounded-[2rem] px-5 py-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
                AI Study Dashboard
              </p>
              <h1 className="mt-1 text-xl font-semibold text-slate-900">Welcome back, Lena</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-slate-700">
                Continue studying
              </button>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] font-semibold text-slate-900">
                LS
              </div>
            </div>
          </header>

          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
