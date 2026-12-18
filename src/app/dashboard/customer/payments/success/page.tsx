import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";

import { PaymentConfetti } from "@/components/bookings/payment-confetti";
import { serverApiFetch } from "@/lib/api-server";

export const instant = false;

type VerifiedTransaction = {
  transactionId?: string;
  amount?: number;
  status?: string;
  createdAt?: string;
};

type VerifyData = {
  bookingId?: string;
  alreadyPaid?: boolean;
  transaction?: VerifiedTransaction | null;
};

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const sessionId = typeof resolved.session_id === "string" ? resolved.session_id : undefined;
  const fallbackBookingId = typeof resolved.booking_id === "string" ? resolved.booking_id : undefined;

  let result: VerifyData | null = null;
  let errorMessage = "";

  if (!sessionId) {
    errorMessage = "Missing payment session. If you already paid, check your payment history.";
  } else {
    try {
      // Server-side verify - frontend URL ke proof dhora hoy na।
      result = (await serverApiFetch<VerifyData>("/payments/verify", {
        method: "POST",
        body: { sessionId },
      })).data;
    } catch (caught) {
      errorMessage = caught instanceof Error ? caught.message : "Could not verify the payment.";
    }
  }

  const bookingId = result?.bookingId ?? fallbackBookingId;
  const bookingHref = bookingId
    ? `/dashboard/customer/bookings/${bookingId}`
    : "/dashboard/customer/bookings";

  // Verify fail hole success ar confetti kichu-i na।
  if (errorMessage) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <span className="flex size-20 items-center justify-center rounded-full bg-red-50 text-red-600 ring-8 ring-red-50/60">
          <XCircle className="size-10" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-stone-900">
          Payment verification failed
        </h2>
        <p className="mt-2 text-sm text-stone-500">{errorMessage}</p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Link
            href={bookingHref}
            className="inline-flex h-10 items-center justify-center rounded-full bg-emerald-900 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Back to My Booking
          </Link>
          <Link
            href="/dashboard/customer/payments"
            className="inline-flex h-10 items-center justify-center rounded-full border border-stone-300 px-5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
          >
            Payment History
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center text-center">
      {/* Verified success hole ekbar confetti (1 second) */}
      <PaymentConfetti />

      <span className="flex size-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 ring-8 ring-emerald-50">
        <CheckCircle2 className="size-10" aria-hidden="true" />
      </span>

      <h2 className="mt-5 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
        Payment Successful!
      </h2>
      <p className="mt-2 text-sm text-stone-500">
        Thank you - your payment has been verified and your booking is now marked as paid.
      </p>

      <div className="mt-6 w-full rounded-2xl border border-stone-200 bg-white p-5 text-left shadow-sm">
        <dl className="space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-stone-400">Amount paid</dt>
            <dd className="text-lg font-semibold text-emerald-900">
              ৳{(result?.transaction?.amount ?? 0).toLocaleString()}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-stone-400">Status</dt>
            <dd>
              <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                {result?.transaction?.status ?? "paid"}
              </span>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-stone-400">Transaction</dt>
            <dd className="truncate font-mono text-xs text-stone-600">
              {result?.transaction?.transactionId?.slice(0, 24) ?? "verified"}...
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
        <Link
          href={bookingHref}
          className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-900 px-6 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          Back to My Booking
        </Link>
        <Link
          href="/dashboard/customer/payments"
          className="inline-flex h-11 items-center justify-center rounded-full border border-stone-300 bg-white px-6 text-sm font-semibold text-stone-700 transition hover:border-emerald-800 hover:bg-emerald-50 hover:text-emerald-900"
        >
          View Payment History
        </Link>
      </div>
    </div>
  );
}
