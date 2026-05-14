import { MarketingHeader } from "@/components/marketing-header";
import { SiteFooter } from "@/components/site-footer";
import { featureHighlights } from "@/lib/mock-data";

const featureDetails = [
  "File upload and note summaries",
  "Smart study room with flashcards, pretests, guides, and tutoring",
  "Course progress tracking with weak-topic detection",
  "Grade calculator with target-score planning",
  "AI suggestions based on recent quiz performance",
  "Student-friendly dashboard and mobile-ready navigation",
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <MarketingHeader />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
            Features
          </p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight text-slate-950">
            Everything students need to turn class material into effective study sessions
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted">
            The platform is designed around the real jobs students do before exams: organize
            content, rehearse it, test themselves, and stay aware of their grade standing.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {featureHighlights.map((feature) => (
            <article key={feature.title} className="shell-card rounded-[2rem] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Core feature
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950">{feature.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>

        <div className="shell-card mt-8 rounded-[2rem] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
            Included in the framework
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featureDetails.map((detail) => (
              <div key={detail} className="rounded-[1.5rem] bg-white p-5 text-sm text-slate-700">
                {detail}
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
