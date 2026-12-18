import Image from "next/image";
import Link from "next/link";
import { AlertCircle, CalendarCheck, UtensilsCrossed } from "lucide-react";

import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { CancelBookingButton } from "@/components/bookings/cancel-booking-button";
import { serverApiFetch } from "@/lib/api-server";
import type { Booking, CustomerStats } from "@/lib/catering-types";

export const instant = false;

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

  // Filter tab-e count dekhano jonno status-wise count।
  let statusCounts: Record<string, number> = {};
  try {
    statusCounts = (await serverApiFetch<CustomerStats>("/bookings/my/stats")).data.statusCounts ?? {};
  } catch {
    statusCounts = {};
  }
  const totalCount = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);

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
        {statuses.map((item) => {
          const count = item.value ? (statusCounts[item.value] ?? 0) : totalCount;

          return (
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
              {/* Koto gulo ei status-e ache */}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  status === item.value ? "bg-white/20 text-white" : "bg-stone-100 text-stone-500"
                }`}
              >
                {count}
              </span>
            </Link>
          );
        })}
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
              <div className="flex min-w-0 items-center gap-3">
                {/* Bam pashe package image */}
                <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                  {booking.packageImage ? (
                    <Image
                      src={booking.packageImage}
                      alt={booking.packageName}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-stone-300">
                      <UtensilsCrossed className="size-5" aria-hidden="true" />
                    </div>
                  )}
                </div>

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
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <BookingStatusBadge status={booking.status} />
                {/* Completed booking-er pashe payment status */}
                {booking.status === "completed" && (
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
                      booking.paymentStatus === "paid"
                        ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
                        : "bg-amber-50 text-amber-800 ring-amber-200"
                    }`}
                  >
                    {booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}
                  </span>
                )}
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

    </div>
  );
}
