const guideSections = [
  "Main concepts",
  "Definitions",
  "Key examples",
  "Important formulas",
  "Possible exam questions",
  "Simple explanations",
];

export default function StudyGuidesPage() {
  return (
    <div className="space-y-6">
      <section className="shell-card rounded-[2rem] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
          Study Guide Generator
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-950">
          Turn raw notes into a clear review packet
        </h2>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {guideSections.map((section) => (
          <article key={section} className="shell-card rounded-[2rem] p-6">
            <h3 className="text-xl font-semibold text-slate-950">{section}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              This block is ready for AI-generated content pulled from selected course notes or
              uploaded files.
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
