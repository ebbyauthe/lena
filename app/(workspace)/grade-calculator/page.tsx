import { gradeItems } from "@/lib/mock-data";

export default function GradeCalculatorPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="shell-card rounded-[2rem] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
          Grade Calculator
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-950">Track scores and predict your target</h2>
        <div className="mt-6 space-y-4">
          {gradeItems.map((item) => (
            <div key={item.name} className="rounded-[1.5rem] bg-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900">{item.name}</h3>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                  {item.weight}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600">Score: {item.score}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mesh-panel rounded-[2rem] border border-[var(--border)] p-8 shadow-[var(--shadow)]">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
          Example insight
        </p>
        <h2 className="mt-3 text-4xl font-semibold text-slate-950">
          You currently have 78%. To finish with 85%, you need 90% on the final exam.
        </h2>
        <p className="mt-5 text-lg leading-8 text-slate-700">
          This layout is ready for weighted calculations, target-grade logic, and eventually GPA
          forecasting.
        </p>
      </section>
    </div>
  );
}
