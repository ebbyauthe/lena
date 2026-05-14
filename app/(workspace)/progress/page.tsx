import { studyTimeline } from "@/lib/mock-data";

export default function ProgressPage() {
  const maxMinutes = Math.max(...studyTimeline.map((entry) => entry.minutes));

  return (
    <div className="space-y-6">
      <section className="shell-card rounded-[2rem] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
          Progress Tracking
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-950">
          See how your study habits and quiz scores are improving over time
        </h2>
      </section>

      <section className="shell-card rounded-[2rem] p-6">
        <div className="grid gap-5 md:grid-cols-7 md:items-end">
          {studyTimeline.map((entry) => (
            <div key={entry.day} className="flex flex-col items-center gap-3">
              <div className="flex h-52 items-end">
                <div
                  className="w-10 rounded-t-2xl bg-[var(--primary)]"
                  style={{ height: `${(entry.minutes / maxMinutes) * 100}%` }}
                />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-slate-800">{entry.day}</p>
                <p className="text-xs text-muted">{entry.minutes} min</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
