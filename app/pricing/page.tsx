import Link from "next/link";
import { MarketingHeader } from "@/components/marketing-header";
import { SiteFooter } from "@/components/site-footer";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Best for testing the AI study workflow before upgrading.",
    features: ["Limited flashcards", "Limited AI generations", "Basic grade calculator"],
  },
  {
    name: "Pro",
    price: "$12",
    description: "For students who want full study room access across all courses.",
    features: [
      "Unlimited flashcards",
      "More AI usage",
      "File uploads and summaries",
      "Full study room and course tracking",
    ],
  },
  {
    name: "School",
    price: "Later",
    description: "Planned for shared decks, classrooms, and instructor tools.",
    features: ["Classrooms", "Teacher dashboard", "Shared study sets"],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <MarketingHeader />
      <main className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
            Pricing
          </p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight text-slate-950">
            Start simple now, expand when students need more power
          </h1>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className={`shell-card rounded-[2rem] p-8 ${index === 1 ? "bg-slate-950 text-white" : ""}`}
            >
              <p
                className={`text-sm font-semibold uppercase tracking-[0.2em] ${
                  index === 1 ? "text-[var(--accent)]" : "text-[var(--primary)]"
                }`}
              >
                {plan.name} plan
              </p>
              <h2 className="mt-4 text-4xl font-semibold">{plan.price}</h2>
              <p className={`mt-4 text-sm leading-7 ${index === 1 ? "text-slate-300" : "text-slate-600"}`}>
                {plan.description}
              </p>
              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className={`rounded-[1.25rem] px-4 py-3 text-sm ${
                      index === 1 ? "bg-white/10 text-slate-100" : "bg-white text-slate-700"
                    }`}
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/signup"
            className="inline-flex rounded-full bg-[var(--primary)] px-6 py-3.5 text-base font-semibold text-white"
          >
            Start Free
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
