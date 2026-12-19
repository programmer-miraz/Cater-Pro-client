// Homepage section-er common heading (eyebrow + title + description)।
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-2 ${alignment}`}>
      <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-emerald-800 uppercase">
        <span className="h-px w-6 bg-[#B8893E]" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-xl text-sm leading-relaxed text-stone-500">{description}</p>
      )}
    </div>
  );
}
