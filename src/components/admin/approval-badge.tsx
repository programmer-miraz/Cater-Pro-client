// Approval status badge - purono package-e status na thakle "Approved"।
export function ApprovalBadge({ status }: { status?: "pending" | "approved" | "rejected" }) {
  const normalized = status ?? "approved";

  const styles = {
    pending: "bg-amber-50 text-amber-800 ring-amber-200",
    approved: "bg-emerald-50 text-emerald-800 ring-emerald-200",
    rejected: "bg-red-50 text-red-700 ring-red-200",
  } as const;

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase ring-1 ${styles[normalized]}`}
    >
      {normalized}
    </span>
  );
}
