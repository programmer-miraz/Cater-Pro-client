// Dashboard-er je page-gulo ekhono banano hoyni - segulote ek-i rokom
// porishkar empty state dekhai. Feature banale ei file replace hobe.
export function DashboardPlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-lg font-semibold tracking-tight text-stone-900">{title}</h2>
      <p className="mt-1 max-w-xl text-sm leading-relaxed text-stone-500">{description}</p>
      <span className="mt-5 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
        Coming soon
      </span>
    </section>
  );
}
