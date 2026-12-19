// Choto CSS bar chart - kono chart library chara, asol count theke।

const barColors: Record<string, string> = {
  pending: "bg-amber-400",
  confirmed: "bg-emerald-500",
  preparation: "bg-sky-400",
  in_progress: "bg-cyan-500",
  completed: "bg-green-600",
  cancelled: "bg-stone-300",
  rejected: "bg-rose-400",
  paid: "bg-emerald-500",
  failed: "bg-red-400",
  refunded: "bg-stone-300",
};

export type BarDatum = { key: string; label: string; value: number };

export function StatusBars({ data }: { data: BarDatum[] }) {
  const max = Math.max(1, ...data.map((item) => item.value));

  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.key}>
          <div className="flex items-center justify-between text-xs">
            <span className="text-stone-500">{item.label}</span>
            <span className="font-semibold text-stone-700">{item.value}</span>
          </div>
          <div
            className="mt-1 h-2 overflow-hidden rounded-full bg-stone-100"
            role="img"
            aria-label={`${item.label}: ${item.value}`}
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${barColors[item.key] ?? "bg-emerald-500"}`}
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
