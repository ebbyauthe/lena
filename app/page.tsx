import Link from "next/link";
import { MarketingHeader } from "@/components/marketing-header";
import { SiteFooter } from "@/components/site-footer";
import { courses, dashboardMetrics, featureHighlights } from "@/lib/mock-data";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <MarketingHeader />
      <main>
        <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-24">
          <div className="flex flex-col justify-center">
            <span className="mb-6 inline-flex w-fit rounded-full bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--primary-strong)]">
              AI-powered flashcards, quizzes, study guides, and grade insight
            </span>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight text-slate-950 md:text-6xl">
              Study smarter with one workspace for notes, quizzes, and exam prep.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              lena helps students turn class material into flashcards, pretests,
              summaries, and practical study plans so they can spend less time organizing and
              more time actually learning.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-[var(--primary-strong)]"
              >
                Get Started
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white px-6 py-3.5 text-base font-semibold text-slate-800"
              >
                See Features
              </Link>
            </div>
          </div>

          <div className="shell-card rounded-[2rem] p-5">
            <div className="grid gap-4 md:grid-cols-2">
              {dashboardMetrics.map((metric) => (
                <div key={metric.label} className="rounded-[1.5rem] bg-white p-5">
                  <p className="text-sm text-muted">{metric.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">{metric.value}</p>
                  <p className="mt-2 text-sm text-slate-600">{metric.detail}</p>
                </div>
              ))}
            </div>
            <div className="mesh-panel mt-4 rounded-[1.75rem] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
                    AI Suggestion
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                    Review Biology before your next pretest
                  </h2>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-700">
                  Smart Study
                </span>
              </div>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-700">
                Once a student starts using the app, lena can suggest the next best review step
                based on weak topics, upcoming tests, and recent study activity.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
          <div className="shell-card rounded-[2rem] p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
                  Why students use it
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">
                  One study flow from raw notes to exam confidence
                </h2>
              </div>
              <p className="max-w-2xl text-muted">
                The MVP focuses on the core loop that matters most: create a course, add notes,
                generate flashcards and quizzes, and keep improving through guided review.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {featureHighlights.map((feature) => (
                <article key={feature.title} className="rounded-[1.5rem] bg-white p-6">
                  <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="shell-card rounded-[2rem] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
                How it works
              </p>
              <div className="mt-6 space-y-5">
                {[
                  "Create a course and add notes, slides, or pasted text.",
                  "Generate flashcards, pretests, and study guides in seconds.",
                  "Track weak topics, review progress, and grade targets in one dashboard.",
                ].map((step, index) => (
                  <div key={step} className="flex gap-4 rounded-[1.5rem] bg-white p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--warm)] font-semibold text-slate-900">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-7 text-slate-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="shell-card rounded-[2rem] p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
                    Course Snapshot
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold text-slate-950">
                    Your study room revolves around real classes
                  </h2>
                </div>
                <Link
                  href="/dashboard"
                  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-800"
                >
                  Open Dashboard
                </Link>
              </div>
              <div className="mt-6 space-y-4">
                {courses.map((course) => (
                  <div key={course.id} className="rounded-[1.5rem] bg-white p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                          {course.code}
                        </p>
                        <h3 className="mt-1 text-xl font-semibold text-slate-900">{course.name}</h3>
                      </div>
                      <div className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-sm font-medium text-slate-800">
                        {course.grade}
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">{course.focus}</p>
                    <div className="mt-4 h-3 rounded-full bg-slate-100">
                      <div
                        className="h-3 rounded-full bg-[var(--primary)]"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:pb-20">
          <div className="rounded-[2.5rem] bg-slate-950 px-8 py-10 text-white shadow-2xl shadow-slate-900/15">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
                  MVP Focus
                </p>
                <h2 className="mt-2 text-3xl font-semibold">
                  A student creates a course, adds notes, and gets instant study tools.
                </h2>
              </div>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-950"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
