import { flashcards } from "@/lib/mock-data";

export default function FlashcardsPage() {
  return (
    <div className="space-y-6">
      <section className="shell-card rounded-[2rem] p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
              AI Flashcards
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950">Generate cards from notes or pasted text</h2>
          </div>
          <button className="rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white">
            Generate Flashcards
          </button>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {flashcards.map((card) => (
          <article key={card.question} className="shell-card rounded-[2rem] p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-medium text-slate-800">
                {card.difficulty}
              </span>
              <span className="text-muted">{card.course}</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold text-slate-950">{card.question}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-700">{card.answer}</p>
            <div className="mt-5 rounded-full bg-white px-3 py-2 text-sm font-medium text-slate-700">
              Tag: {card.tag}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
