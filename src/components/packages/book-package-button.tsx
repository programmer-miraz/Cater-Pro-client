"use client";

import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { toast } from "sonner";

// canBook server theke ashe (verified session role diye)।
// Booking Customer-only - manager/admin click korle kothao jabe na,
// shudhu ekta choto toast dekhbe. Backend guard agei ache - eta shudhu UX।
export function BookPackageButton({
  packageId,
  canBook,
}: {
  packageId: string;
  canBook: boolean;
}) {
  if (canBook) {
    return (
      <Link
        href={`/dashboard/customer/bookings/new?packageId=${packageId}`}
        className="mt-2 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-900 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800"
      >
        <CalendarCheck className="size-4" aria-hidden="true" />
        Book This Package
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toast.info("Booking is available for Customers only.")}
      className="mt-2 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-stone-300 px-6 text-sm font-semibold text-stone-600 shadow-sm transition hover:bg-stone-400/60"
    >
      <CalendarCheck className="size-4" aria-hidden="true" />
      Book This Package
    </button>
  );
}
