import Link from "next/link";
import { AlertCircle, Banknote, ReceiptText, Search } from "lucide-react";

import { serverApiFetch } from "@/lib/api-server";
import type { AdminTransaction, CurrencyRevenue } from "@/lib/catering-types";

export const instant = false;

const statusFilters = [
  { value: "", label: "All" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" },
];

const statusStyles: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  failed: "bg-red-50 text-red-700 ring-red-200",
  refunded: "bg-stone-100 text-stone-700 ring-stone-200",
};

function first(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

export default async function AdminTransactionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const search = first(resolved.search) ?? "";
  const status = first(resolved.status) ?? "";
  const page = first(resolved.page) ?? "1";

  const params = new URLSearchParams({ page, limit: "10" });
  if (search) params.set("search", search);
  if (status) params.set("status", status);

  let transactions: AdminTransaction[] = [];
  let revenue: CurrencyRevenue[] = [];
  let counts: Record<string, number> = {};
  let meta = { total: 0, page: 1, totalPages: 1 };
  let errorMessage = "";

  try {
    const response = await serverApiFetch<AdminTransaction[]>(
      `/admin/transactions?${params.toString()}`
    );
    transactions = response.data;
    meta = response.meta ?? meta;
    const extraMeta = response.meta as
      | { revenue?: CurrencyRevenue[]; counts?: Record<string, number> }
      | undefined;
    revenue = extraMeta?.revenue ?? [];
    counts = extraMeta?.counts ?? {};
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load transactions.";
  }

  const filterHref = (value: string) => {
    const query = new URLSearchParams();
    if (value) query.set("status", value);
    if (search) query.set("search", search);
    return `?${query.toString()}`;
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Manage Transactions</h2>
        <p className="text-sm text-stone-500">
          All verified payments across the platform. Read-only.
        </p>
      </div>

      {/* Revenue - currency onujai alada (convert kora hoy na) */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {revenue.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-3">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Banknote className="size-4.5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-2xl font-semibold text-stone-900">৳0</p>
            <p className="text-xs text-stone-500">Total Verified Revenue · no paid transactions yet</p>
          </div>
        ) : (
          revenue.map((row) => (
            <div key={row.currency} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Banknote className="size-4.5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-2xl font-semibold text-stone-900">
                {row.currency} {row.total.toLocaleString()}
              </p>
              <p className="text-xs text-stone-500">
                Verified Revenue · {row.count} successful transaction{row.count === 1 ? "" : "s"}
              </p>
            </div>
          ))
        )}
      </div>

      <form method="get" className="flex gap-2">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400" aria-hidden="true" />
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Search transaction or payment intent id..."
            className="h-10 w-full rounded-lg border border-stone-200 bg-white pr-3 pl-9 text-sm outline-none focus:border-emerald-700"
          />
        </div>
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-lg bg-emerald-900 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap gap-1.5">
        {statusFilters.map((item) => (
          <Link
            key={item.value}
            href={filterHref(item.value)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
              status === item.value
                ? "bg-emerald-900 text-white"
                : "border border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
            }`}
          >
            {item.label}
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                status === item.value ? "bg-white/20 text-white" : "bg-stone-100 text-stone-500"
              }`}
            >
              {counts[item.value || "all"] ?? 0}
            </span>
          </Link>
        ))}
        <span className="ml-auto self-center text-xs text-stone-400">{meta.total} transactions</span>
      </div>

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : transactions.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <ReceiptText className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No transactions found</p>
          <p className="text-xs text-stone-400">Payments made by customers will appear here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-stone-100 text-[11px] tracking-wide text-stone-400 uppercase">
              <tr>
                <th className="px-4 py-3 font-medium">Transaction</th>
                <th className="px-4 py-3 font-medium">Booking</th>
                <th className="px-4 py-3 font-medium">Customer / Manager</th>
                <th className="px-4 py-3 font-medium">Package</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {transactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="px-4 py-3">
                    <p className="font-mono text-xs text-stone-700">{tx.transactionId.slice(0, 22)}...</p>
                    <p className="font-mono text-[10px] text-stone-400">
                      {tx.paymentIntentId ? tx.paymentIntentId.slice(0, 18) + "..." : "no intent id"}
                    </p>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-stone-500">
                    #{tx.bookingRef ?? String(tx.bookingId).slice(-8).toUpperCase()}
                  </td>
                  <td className="px-4 py-3 text-xs text-stone-600">
                    <p>{tx.customer?.name ?? "Customer"}</p>
                    <p className="text-stone-400">{tx.manager?.name ?? "No manager"}</p>
                  </td>
                  <td className="max-w-40 truncate px-4 py-3 text-xs text-stone-600">{tx.packageName ?? "—"}</td>
                  <td className="px-4 py-3 font-semibold text-emerald-900">
                    {tx.amount.toLocaleString()} {tx.currency.toUpperCase()}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${statusStyles[tx.status] ?? statusStyles.pending}`}
                    >
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-stone-500">
                    {new Date(tx.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!errorMessage && meta.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-stone-500">
          <span>
            Page {meta.page} of {meta.totalPages}
          </span>
          <div className="flex gap-2">
            {meta.page > 1 && (
              <Link
                href={`?${new URLSearchParams({ ...(search ? { search } : {}), ...(status ? { status } : {}), page: String(meta.page - 1) })}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium hover:bg-stone-50"
              >
                Previous
              </Link>
            )}
            {meta.page < meta.totalPages && (
              <Link
                href={`?${new URLSearchParams({ ...(search ? { search } : {}), ...(status ? { status } : {}), page: String(meta.page + 1) })}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium hover:bg-stone-50"
              >
                Next
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
