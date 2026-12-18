import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ChefHat, Mail, MapPin, UserRound, Users } from "lucide-react";

import { BookingProgressTimeline } from "@/components/bookings/booking-progress-timeline";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { serverApiFetch } from "@/lib/api-server";
import type { AdminBooking } from "@/lib/catering-types";

export const instant = false;

export default async function AdminBookingDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let booking: AdminBooking;
  try {
    booking = (await serverApiFetch<AdminBooking>(`/admin/bookings/${id}`)).data;
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link
        href="/dashboard/admin/bookings"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-emerald-800"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to All Bookings
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div>
          <p className="text-[11px] font-medium tracking-wide text-stone-400 uppercase">
            Booking #{booking._id.slice(-8).toUpperCase()}
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-stone-900">{booking.packageName}</h2>
        </div>
        <div className="flex items-center gap-2">
          <BookingStatusBadge status={booking.status} />
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
              booking.paymentStatus === "paid"
                ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
                : "bg-stone-50 text-stone-500 ring-stone-200"
            }`}
          >
            {booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}
          </span>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-stone-900">People</h3>
            <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <UserRound className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
                <div>
                  <p className="text-xs text-stone-400">Customer</p>
                  <p className="font-medium text-stone-800">{booking.customer?.name ?? "Unknown"}</p>
                  <p className="flex items-center gap-1 text-xs text-stone-500">
                    <Mail className="size-3" aria-hidden="true" />
                    {booking.customer?.email ?? "No email"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ChefHat className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
                <div>
                  <p className="text-xs text-stone-400">Catering manager</p>
                  <p className="font-medium text-stone-800">{booking.manager?.name ?? "Unassigned"}</p>
                  <p className="text-xs text-stone-500">{booking.manager?.email ?? ""}</p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-stone-900">Event Details</h3>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <CalendarDays className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-stone-400">Event date</dt>
                  <dd className="font-medium text-stone-800">{new Date(booking.eventDate).toLocaleDateString()}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-stone-400">Location</dt>
                  <dd className="font-medium text-stone-800">{booking.eventLocation}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Users className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-stone-400">Guests</dt>
                  <dd className="font-medium text-stone-800">{booking.guestCount}</dd>
                </div>
              </div>
              <div>
                <dt className="text-xs text-stone-400">Event type</dt>
                <dd className="font-medium text-stone-800">{booking.eventType}</dd>
              </div>
            </dl>

            {booking.specialRequirements && (
              <div className="mt-4 rounded-xl bg-stone-50 p-3 text-xs text-stone-600">
                <p className="font-semibold text-stone-700">Special requirements</p>
                <p className="mt-1">{booking.specialRequirements}</p>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-stone-900">Amount</h3>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between text-stone-600">
                <dt>Price per person</dt>
                <dd>৳{booking.packagePricePerPerson.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between text-stone-600">
                <dt>Guests</dt>
                <dd>× {booking.guestCount}</dd>
              </div>
              <div className="flex justify-between border-t border-stone-100 pt-2 text-base font-semibold text-emerald-900">
                <dt>Total</dt>
                <dd>৳{booking.totalAmount.toLocaleString()}</dd>
              </div>
            </dl>
            <p className="mt-2 text-[11px] text-stone-400">
              Payment status changes only through verified Stripe payment. Admin cannot mark it paid.
            </p>
          </section>
        </div>

        <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-stone-900">Booking Progress</h3>
          <BookingProgressTimeline status={booking.status} />
        </section>
      </div>
    </div>
  );
}
