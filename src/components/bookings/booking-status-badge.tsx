import type { BookingStatus } from "@/lib/catering-types";

const styles: Record<BookingStatus, { label: string; className: string }> = {
  pending: { label: "Pending Request", className: "bg-amber-50 text-amber-800 ring-amber-200" },
  confirmed: { label: "Confirmed", className: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  preparation: { label: "Preparation", className: "bg-sky-50 text-sky-800 ring-sky-200" },
  in_progress: { label: "In Progress", className: "bg-cyan-50 text-cyan-800 ring-cyan-200" },
  completed: { label: "Completed", className: "bg-green-50 text-green-800 ring-green-200" },
  cancelled: { label: "Cancelled", className: "bg-red-50 text-red-700 ring-red-200" },
  rejected: { label: "Rejected", className: "bg-rose-50 text-rose-700 ring-rose-200" },
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const style = styles[status] ?? styles.pending;

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${style.className}`}
    >
      {style.label}
    </span>
  );
}
