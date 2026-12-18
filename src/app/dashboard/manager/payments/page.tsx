import { AlertCircle, Banknote, CreditCard, Info, ReceiptText } from "lucide-react";

import { serverApiFetch } from "@/lib/api-server";
import type { Transaction, TransactionSummary } from "@/lib/catering-types";

export const instant = false;

const statusStyles: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  failed: "bg-red-50 text-red-700 ring-red-200",
  refunded: "bg-stone-100 text-stone-700 ring-stone-200",
};

type TransactionsMeta = { summary?: TransactionSummary };

export default async function ManagerPaymentsPage() {
  let transactions: Transaction[] = [];
  let summary: TransactionSummary = { totalRevenue: 0, successfulTransactions: 0 };
  let errorMessage = "";

  try {
    const response = await serverApiFetch<Transaction[]>("/manager/transactions");
    transactions = response.data;
    // summary meta-r sathe ashe
    summary = (response.meta as TransactionsMeta | undefined)?.summary ?? summary;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load payment records.";
  }

  const hasTransactions = transactions.length > 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Payments &amp; Revenue</h2>
        <p className="text-sm text-stone-500">
          Payment records for your bookings. Revenue is counted only from verified transactions.
        </p>
      </div>

      {/* Revenue summary - sob value asol transaction data theke, invent kora noy. */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Banknote className="size-4.5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-2xl font-semibold text-stone-900">
            ৳{summary.totalRevenue.toLocaleString()}
          </p>
          <p className="text-xs text-stone-500">Total Revenue Received</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <CreditCard className="size-4.5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-2xl font-semibold text-stone-900">{summary.successfulTransactions}</p>
          <p className="text-xs text-stone-500">Successful Transactions</p>
        </div>
      </div>

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : !hasTransactions ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <ReceiptText className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No payment records yet</p>
          <p className="max-w-sm text-xs leading-relaxed text-stone-400">
            Online payment is not integrated yet. Once customers can pay for completed
            bookings, their transactions will be listed here automatically.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-stone-100 text-[11px] tracking-wide text-stone-400 uppercase">
              <tr>
                <th className="px-4 py-3 font-medium">Transaction</th>
                <th className="px-4 py-3 font-medium">Booking</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Method</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {transactions.map((tx) => (
                <tr key={tx._id}>
                  <td className="px-4 py-3 font-mono text-xs text-stone-700">{tx.transactionId}</td>
                  <td className="px-4 py-3 font-mono text-xs text-stone-400">
                    {String(tx.bookingId).slice(-8).toUpperCase()}
                  </td>
                  <td className="px-4 py-3 font-semibold text-emerald-900">
                    ৳{tx.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-stone-600">{tx.method}</td>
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

      <p className="flex items-start gap-2 rounded-xl bg-stone-50 p-3 text-[11px] leading-relaxed text-stone-400">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        Payment status is updated only after server-side payment verification. Managers
        cannot mark a booking as paid manually.
      </p>
    </div>
  );
}
