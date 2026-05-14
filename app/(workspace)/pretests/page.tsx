import { quizQuestions } from "@/lib/mock-data";

export default function PretestsPage() {
  return (
    <div className="space-y-6">
      <section className="shell-card rounded-[2rem] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
          Pretest Questions
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-950">
          Practice before the real exam and identify weak topics fast
        </h2>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {quizQuestions.map((question, index) => (
          <article key={question.prompt} className="shell-card rounded-[2rem] p-6">
            <div className="flex items-center justify-between text-sm">
              <span className="rounded-full bg-slate-950 px-3 py-1 font-medium text-white">
                Question {index + 1}
              </span>
              <span className="text-muted">{question.type}</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold text-slate-950">{question.prompt}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Weak topic flagged: {question.weakTopic}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
