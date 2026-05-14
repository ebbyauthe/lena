const roomSections = [
  "Smart Study",
  "Flashcards",
  "Pretest Questions",
  "Study Guide",
  "Notes Summary",
  "AI Tutor Chat",
];

export default function StudyRoomPage() {
  return (
    <div className="space-y-6">
      <section className="mesh-panel rounded-[2rem] border border-[var(--border)] p-8 shadow-[var(--shadow)]">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
          Study Room
        </p>
        <h2 className="mt-3 text-4xl font-semibold text-slate-950">
          The center of the app for focused review and guided practice
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
          Choose a course, add notes, and let AI generate the study mode you need next. This page
          is designed to become the primary authenticated workspace as the product grows.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {roomSections.map((section) => (
          <article key={section} className="shell-card rounded-[2rem] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Workspace block
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-950">{section}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Ready for connected notes, AI generation, and saved progress once backend flows are
              wired in.
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
