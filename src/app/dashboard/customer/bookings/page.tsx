import Link from "next/link";
import { AlertCircle, CalendarCheck } from "lucide-react";

import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { CancelBookingButton } from "@/components/bookings/cancel-booking-button";
import { serverApiFetch } from "@/lib/api-server";
import type { Booking, Transaction } from "@/lib/catering-types";

export const instant = false;

const transactionStyles: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  failed: "bg-red-50 text-red-700 ring-red-200",
  refunded: "bg-stone-100 text-stone-700 ring-stone-200",
};

const statuses = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "preparation", label: "Preparation" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

function first(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

export default async function CustomerBookingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const status = first(resolved.status) ?? "";
  const page = first(resolved.page) ?? "1";

  const params = new URLSearchParams({ page, limit: "10" });
  if (status) params.set("status", status);

  let bookings: Booking[] = [];
  let meta = { total: 0, page: 1, totalPages: 1 };
  let errorMessage = "";

  try {
    const response = await serverApiFetch<Booking[]>(`/bookings/my?${params.toString()}`);
    bookings = response.data;
    meta = response.meta ?? meta;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load your bookings.";
  }

  // Payment history - shudhu nijer transaction gulo।
  let transactions: Transaction[] = [];
  let transactionError = "";
  try {
    transactions = (await serverApiFetch<Transaction[]>("/payments/my")).data;
  } catch (caught) {
    transactionError = caught instanceof Error ? caught.message : "Could not load payment history.";
  }

  const filterHref = (value: string) => (value ? `?status=${value}` : "?");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-stone-900">My Bookings</h2>
          <p className="text-sm text-stone-500">Track all your catering booking requests.</p>
        </div>
        <Link
          href="/dashboard/customer/packages"
          className="rounded-full bg-emerald-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
        >
          + New Booking
        </Link>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {statuses.map((item) => (
          <Link
            key={item.value}
            href={filterHref(item.value)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              status === item.value
                ? "bg-emerald-900 text-white"
                : "border border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : bookings.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <CalendarCheck className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No bookings found</p>
          <p className="text-xs text-stone-400">
            {status ? "No bookings with this status." : "You have not booked any catering package yet."}
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {bookings.map((booking) => (
            <li
              key={booking._id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium tracking-wide text-stone-400 uppercase">
                  #{booking._id.slice(-8).toUpperCase()}
                </p>
                <p className="truncate text-sm font-semibold text-stone-900">{booking.packageName}</p>
                <p className="text-xs text-stone-500">
                  {new Date(booking.eventDate).toLocaleDateString()} · {booking.guestCount} guests ·{" "}
                  <span className="font-semibold text-emerald-900">৳{booking.totalAmount.toLocaleString()}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <BookingStatusBadge status={booking.status} />
                {booking.status === "pending" && <CancelBookingButton bookingId={booking._id} />}
                <Link
                  href={`/dashboard/customer/bookings/${booking._id}`}
                  className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  View Details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      {!errorMessage && meta.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-stone-500">
          <span>
            Page {meta.page} of {meta.totalPages}
          </span>
          <div className="flex gap-2">
            {meta.page > 1 && (
              <Link
                href={`?${new URLSearchParams({ ...(status ? { status } : {}), page: String(meta.page - 1) })}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium hover:bg-stone-50"
              >
                Previous
              </Link>
            )}
            {meta.page < meta.totalPages && (
              <Link
                href={`?${new URLSearchParams({ ...(status ? { status } : {}), page: String(meta.page + 1) })}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium hover:bg-stone-50"
              >
                Next
              </Link>
            )}
          </div>
        </div>
      )}

      {/* ---------- Payment History ---------- */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-stone-900">Payment History</h3>

        {transactionError ? (
          <p className="mt-2 text-xs text-red-600" role="alert">
            {transactionError}
          </p>
        ) : transactions.length === 0 ? (
          <p className="mt-2 text-xs text-stone-400">
            No payments yet. After your event is completed you can pay from the booking details.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-stone-100">
            {transactions.map((tx) => (
              <li key={tx._id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-stone-700">
                    {tx.transactionId.slice(0, 24)}...
                  </p>
                  <p className="text-[11px] text-stone-400">
                    Booking #{String(tx.bookingId).slice(-8).toUpperCase()} ·{" "}
                    {new Date(tx.createdAt).toLocaleDateString()} · {tx.method}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-emerald-900">
                    ৳{tx.amount.toLocaleString()}
                  </span>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${transactionStyles[tx.status] ?? transactionStyles.pending}`}
                  >
                    {tx.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
