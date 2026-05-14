import { aiSuggestions, courses, dashboardMetrics } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <article key={metric.label} className="shell-card rounded-[1.75rem] p-5">
            <p className="text-sm text-muted">{metric.label}</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950">{metric.value}</h2>
            <p className="mt-2 text-sm text-slate-600">{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="shell-card rounded-[2rem] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
                My Courses
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Quick overview</h2>
            </div>
            <button className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700">
              Create course
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {courses.map((course) => (
              <article key={course.id} className="rounded-[1.5rem] bg-white p-5">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                      {course.code}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold text-slate-900">{course.name}</h3>
                    <p className="mt-2 text-sm text-slate-600">{course.focus}</p>
                  </div>
                  <div className="flex gap-3 text-sm">
                    <div className="rounded-full bg-[var(--accent-soft)] px-4 py-2 font-medium text-slate-800">
                      {course.grade}
                    </div>
                    <div className="rounded-full bg-slate-100 px-4 py-2 font-medium text-slate-700">
                      Test {course.nextExam}
                    </div>
                  </div>
                </div>
                <div className="mt-4 h-3 rounded-full bg-slate-100">
                  <div
                    className="h-3 rounded-full bg-[var(--primary)]"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <section className="shell-card rounded-[2rem] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
              AI Suggestions
            </p>
            <div className="mt-5 space-y-3">
              {aiSuggestions.map((suggestion) => (
                <div key={suggestion} className="rounded-[1.5rem] bg-white p-4 text-sm leading-7 text-slate-700">
                  {suggestion}
                </div>
              ))}
            </div>
          </section>

          <section className="shell-card rounded-[2rem] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
              Continue Studying
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">Your first course</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Create a course, add notes, and then come back here to resume flashcards or launch a pretest.
            </p>
            <div className="mt-5 flex gap-3">
              <button className="rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white">
                Review flashcards
              </button>
              <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                Start pretest
              </button>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
