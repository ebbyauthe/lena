const settingsSections = [
  "Profile and school info",
  "Notification preferences",
  "Connected login providers",
  "Study defaults and reminder settings",
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <section className="shell-card rounded-[2rem] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
          Settings
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-950">Manage your student workspace</h2>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {settingsSections.map((section) => (
          <article key={section} className="shell-card rounded-[2rem] p-6">
            <h3 className="text-xl font-semibold text-slate-950">{section}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Placeholder panel ready for account forms and user preferences.
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
