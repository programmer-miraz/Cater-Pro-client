import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Users, UtensilsCrossed } from "lucide-react";

import { BookingProgressTimeline } from "@/components/bookings/booking-progress-timeline";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { PayNowButton } from "@/components/bookings/pay-now-button";
import { ReviewForm } from "@/components/bookings/review-form";
import { CancelBookingButton } from "@/components/bookings/cancel-booking-button";
import { serverApiFetch } from "@/lib/api-server";
import type { Booking } from "@/lib/catering-types";

export const instant = false;

export default async function BookingDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const resolved = await searchParams;

  // Stripe theke cancel korle ei flag ashe. Success alada success page-e jay।
  const paymentFlag = typeof resolved.payment === "string" ? resolved.payment : undefined;

  let booking: Booking;
  try {
    booking = (await serverApiFetch<Booking>(`/bookings/my/${id}`)).data;
  } catch {
    // Onno customer-er booking hole-o API 404 dey - tai notFound dekhai.
    notFound();
  }

  // Review shudhu completed + paid booking-e, ekbar-i।
  const canReview = booking.status === "completed" && booking.paymentStatus === "paid";
  let hasReview = false;
  if (canReview) {
    try {
      await serverApiFetch(`/reviews/booking/${booking._id}`);
      hasReview = true;
    } catch {
      hasReview = false;
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link
        href="/dashboard/customer/bookings"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-emerald-800"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to My Bookings
      </Link>

      {/* Stripe theke ferot ashle result banner - verified hole-i success */}
      {paymentFlag === "cancelled" && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" role="status">
          <p className="font-semibold">Payment was not completed.</p>
          <p className="mt-0.5 text-xs">
            Your booking is still unpaid. You can try again from this page if it is still eligible.
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div>
          <p className="text-[11px] font-medium tracking-wide text-stone-400 uppercase">
            Booking #{booking._id.slice(-8).toUpperCase()}
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-stone-900">{booking.packageName}</h2>
          {booking.businessName && (
            <p className="text-xs text-stone-400">by {booking.businessName}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <BookingStatusBadge status={booking.status} />
          {booking.status === "pending" && <CancelBookingButton bookingId={booking._id} />}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-stone-900">Event Details</h3>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <CalendarDays className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-stone-400">Event date</dt>
                  <dd className="font-medium text-stone-800">
                    {new Date(booking.eventDate).toLocaleDateString()}
                  </dd>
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
              <div className="flex items-start gap-2">
                <UtensilsCrossed className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-stone-400">Event type</dt>
                  <dd className="font-medium text-stone-800">{booking.eventType}</dd>
                </div>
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
            <h3 className="text-sm font-semibold text-stone-900">Price Summary</h3>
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
                <dt>Total amount</dt>
                <dd>৳{booking.totalAmount.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between text-xs">
                <dt>Payment</dt>
                <dd>
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${booking.paymentStatus === "paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                      }`}
                  >
                    {booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}
                  </span>
                </dd>
              </div>
            </dl>

            {/* Pay Now shudhu event Completed howar por ar payment baki thakle dekhay. */}
            {booking.status === "completed" && booking.paymentStatus !== "paid" && (
              <>
                <p className="mt-3 text-[11px] text-stone-400">
                  Your event has been completed. You can now pay the full amount.
                </p>
                <PayNowButton bookingId={booking._id} amount={booking.totalAmount} />
              </>
            )}
          </section>
        </div>

        <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-stone-900">Event Progress</h3>
          <BookingProgressTimeline status={booking.status} />
          <p className="mt-5 rounded-lg bg-stone-50 p-3 text-[11px] leading-relaxed text-stone-400">
            Status changes are managed by your catering manager. You can only cancel a
            request while it is pending.
          </p>
        </section>
      </div>

      {/* Review section - completed + paid hole */}
      {canReview &&
        (hasReview ? (
          <p className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            You already reviewed this booking. Thank you!
          </p>
        ) : (
          <ReviewForm bookingId={booking._id} />
        ))}
    </div>
  );
}
