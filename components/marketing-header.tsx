import Link from "next/link";
import { marketingNav } from "@/lib/mock-data";

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--primary)] text-sm font-semibold text-white shadow-lg shadow-blue-500/25">
            LN
          </div>
          <div>
            <p className="text-sm font-semibold lowercase tracking-[0.24em] text-[var(--primary)]">lena</p>
            <p className="text-xs text-muted">Study faster. Retain more.</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
          {marketingNav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[var(--primary)]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/features"
            className="hidden rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-slate-700 md:inline-flex"
          >
            See Features
          </Link>
          <Link
            href="/signup"
            className="inline-flex rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:bg-[var(--primary-strong)]"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
