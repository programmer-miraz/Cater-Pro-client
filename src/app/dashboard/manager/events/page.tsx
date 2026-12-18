import Link from "next/link";
import { AlertCircle, CalendarClock } from "lucide-react";

import { BookingDecisionButtons } from "@/components/manager/booking-decision-buttons";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { serverApiFetch } from "@/lib/api-server";
import type { BookingWithCustomer } from "@/lib/catering-types";

export const instant = false;

export default async function ManagerEventsPage() {
  let bookings: BookingWithCustomer[] = [];
  let errorMessage = "";

  try {
    // events=true -> confirmed/preparation/in_progress/completed
    const response = await serverApiFetch<BookingWithCustomer[]>(
      "/manager/bookings?events=true&limit=20"
    );
    bookings = response.data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load events.";
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Event Progress</h2>
        <p className="text-sm text-stone-500">
          Confirmed events - update their progress as the event moves forward.
        </p>
      </div>

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : bookings.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <CalendarClock className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No confirmed events yet</p>
          <p className="text-xs text-stone-400">
            Accept a booking request and it will appear here.
          </p>
          <Link
            href="/dashboard/manager/bookings"
            className="mt-1 rounded-full bg-emerald-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            View Booking Requests
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {bookings.map((booking) => (
            <li
              key={booking._id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-stone-900">{booking.packageName}</p>
                <p className="text-xs text-stone-500">
                  {booking.customer?.name ?? "Customer"} · {new Date(booking.eventDate).toLocaleDateString()} ·{" "}
                  {booking.guestCount} guests
                </p>
                <p className="text-xs font-semibold text-emerald-900">
                  ৳{booking.totalAmount.toLocaleString()}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <BookingStatusBadge status={booking.status} />
                <BookingDecisionButtons bookingId={booking._id} status={booking.status} />
                <Link
                  href={`/dashboard/manager/bookings/${booking._id}`}
                  className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
