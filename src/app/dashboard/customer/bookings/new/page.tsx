import Link from "next/link";
import { notFound } from "next/navigation";

import { BookingForm } from "@/components/bookings/booking-form";
import { serverApiFetch } from "@/lib/api-server";
import type { CateringPackage } from "@/lib/catering-types";

export const instant = false;

export default async function NewBookingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const packageId = typeof resolved.packageId === "string" ? resolved.packageId : "";

  if (!packageId) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-500">
        No package selected.{" "}
        <Link href="/dashboard/customer/packages" className="font-semibold text-emerald-800 hover:underline">
          Explore packages
        </Link>{" "}
        first.
      </div>
    );
  }

  let pkg: CateringPackage;
  try {
    pkg = (await serverApiFetch<CateringPackage>(`/packages/${packageId}`, { auth: false })).data;
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Book This Package</h2>
        <p className="text-sm text-stone-500">
          Fill in your event details. The total is calculated from the package price and guest count.
        </p>
      </div>
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
        <BookingForm pkg={pkg} />
      </div>
    </div>
  );
}
