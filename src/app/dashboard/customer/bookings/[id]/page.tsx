import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, CheckCircle2, MapPin, Users, UtensilsCrossed } from "lucide-react";

import { BookingProgressTimeline } from "@/components/bookings/booking-progress-timeline";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { PayNowButton } from "@/components/bookings/pay-now-button";
import { PaymentConfetti } from "@/components/bookings/payment-confetti";
import { CancelBookingButton } from "@/components/bookings/cancel-booking-button";
import { serverApiFetch } from "@/lib/api-server";
import type { Booking } from "@/lib/catering-types";

export const instant = false;

type VerifiedTransaction = {
  transactionId?: string;
  amount?: number;
  currency?: string;
  status?: string;
};

type Verification =
  | { kind: "none" }
  | { kind: "success"; transaction: VerifiedTransaction | null }
  | { kind: "error"; message: string };

// Stripe theke ferot asar por session-id diye server-side verify kori।
// paymentStatus shudhu ei verified response theke ashe - URL dekhe na।
async function verifyPaymentIfReturned(sessionId: string | undefined): Promise<Verification> {
  if (!sessionId) return { kind: "none" };

  try {
    const response = await serverApiFetch<{ transaction: VerifiedTransaction | null }>(
      "/payments/verify",
      { method: "POST", body: { sessionId } }
    );
    return { kind: "success", transaction: response.data?.transaction ?? null };
  } catch (caught) {
    return {
      kind: "error",
      message: caught instanceof Error ? caught.message : "Could not verify the payment.",
    };
  }
}

export default async function BookingDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const resolved = await searchParams;

  const paymentFlag = typeof resolved.payment === "string" ? resolved.payment : undefined;
  const sessionId = typeof resolved.session_id === "string" ? resolved.session_id : undefined;

  const verification =
    paymentFlag === "success"
      ? await verifyPaymentIfReturned(sessionId)
      : ({ kind: "none" } as const);

  let booking: Booking;
  try {
    // Verify-er por fetch kori, jate updated paymentStatus-i ashe।
    booking = (await serverApiFetch<Booking>(`/bookings/my/${id}`)).data;
  } catch {
    // Onno customer-er booking hole-o API 404 dey - tai notFound dekhai.
    notFound();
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

      {verification.kind === "success" && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4" role="status">
          {/* Confetti shudhu verified success-e, ekbar mount hoye ekbar-i fire kore। */}
          <PaymentConfetti />
          <p className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
            <CheckCircle2 className="size-4" aria-hidden="true" />
            Payment successful
          </p>
          {verification.transaction && (
            <dl className="mt-2 grid gap-1 text-xs text-emerald-800 sm:grid-cols-2">
              <div>
                Transaction:{" "}
                <span className="font-mono">
                  {verification.transaction.transactionId?.slice(0, 20)}...
                </span>
              </div>
              <div>
                Amount:{" "}
                <span className="font-semibold">
                  ৳{(verification.transaction.amount ?? 0).toLocaleString()}
                </span>
              </div>
              <div>Status: {verification.transaction.status}</div>
            </dl>
          )}
          <Link
            href={`/dashboard/customer/bookings/${id}`}
            className="mt-3 inline-flex rounded-full bg-emerald-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            View Booking
          </Link>
        </div>
      )}

      {verification.kind === "error" && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <p className="font-semibold">Payment verification failed.</p>
          <p className="mt-0.5 text-xs">{verification.message}</p>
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
              <div className="flex justify-between text-xs text-stone-400">
                <dt>Payment</dt>
                <dd>{booking.paymentStatus === "paid" ? "Paid" : "Unpaid"}</dd>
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
    </div>
  );
}
