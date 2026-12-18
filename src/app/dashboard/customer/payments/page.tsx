import Link from "next/link";
import { AlertCircle, CreditCard, ReceiptText } from "lucide-react";

import { serverApiFetch } from "@/lib/api-server";
import type { Transaction } from "@/lib/catering-types";

export const instant = false;

const statusStyles: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  failed: "bg-red-50 text-red-700 ring-red-200",
  refunded: "bg-stone-100 text-stone-700 ring-stone-200",
};

export default async function CustomerPaymentHistoryPage() {
  let transactions: Transaction[] = [];
  let errorMessage = "";

  try {
    // Shudhu nijer transaction gulo - backend-e customerId filter ache।
    transactions = (await serverApiFetch<Transaction[]>("/payments/my?limit=20")).data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load payment history.";
  }

  const totalPaid = transactions
    .filter((tx) => tx.status === "paid")
    .reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Payment History</h2>
        <p className="text-sm text-stone-500">All payments made from your account.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <CreditCard className="size-4.5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-2xl font-semibold text-stone-900">৳{totalPaid.toLocaleString()}</p>
          <p className="text-xs text-stone-500">Total Paid</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <ReceiptText className="size-4.5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-2xl font-semibold text-stone-900">{transactions.length}</p>
          <p className="text-xs text-stone-500">Transactions</p>
        </div>
      </div>

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : transactions.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <ReceiptText className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No payments yet</p>
          <p className="max-w-sm text-xs text-stone-400">
            After your event is completed you can pay for the booking from its details page.
          </p>
          <Link
            href="/dashboard/customer/bookings"
            className="mt-1 rounded-full bg-emerald-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            View My Bookings
          </Link>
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
                  <td className="px-4 py-3 font-mono text-xs text-stone-700">
                    {tx.transactionId.slice(0, 22)}...
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-stone-400">
                    #{String(tx.bookingId).slice(-8).toUpperCase()}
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
    </div>
  );
}
