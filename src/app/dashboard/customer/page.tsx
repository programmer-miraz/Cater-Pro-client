import Link from "next/link";
import { AlertCircle, CalendarCheck, CalendarClock, CheckCircle2, ClipboardList, Hourglass } from "lucide-react";

import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { serverApiFetch } from "@/lib/api-server";
import type { CustomerStats } from "@/lib/catering-types";

export const instant = false;

const statCards = [
  { key: "totalBookings", label: "Total Bookings", icon: ClipboardList, tone: "bg-stone-100 text-stone-700" },
  { key: "pending", label: "Pending Requests", icon: Hourglass, tone: "bg-amber-50 text-amber-700" },
  { key: "confirmed", label: "Confirmed", icon: CalendarClock, tone: "bg-sky-50 text-sky-700" },
  { key: "completed", label: "Completed Events", icon: CheckCircle2, tone: "bg-emerald-50 text-emerald-700" },
] as const;

export default async function CustomerOverview() {
  let stats: CustomerStats | null = null;
  let errorMessage = "";

  try {
    stats = (await serverApiFetch<CustomerStats>("/bookings/my/stats")).data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load your dashboard.";
  }

  if (errorMessage) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
        <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
        {errorMessage}
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Welcome back 👋</h2>
        <p className="text-sm text-stone-500">Here is what is happening with your catering bookings.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.key} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <span className={`inline-flex size-9 items-center justify-center rounded-xl ${card.tone}`}>
              <card.icon className="size-4.5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-2xl font-semibold text-stone-900">{stats[card.key]}</p>
            <p className="text-xs text-stone-500">{card.label}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-stone-900">Recent Bookings</h3>
          <Link href="/dashboard/customer/bookings" className="text-xs font-medium text-emerald-800 hover:underline">
            View all
          </Link>
        </div>

        {stats.recentBookings.length === 0 ? (
          <div className="mt-8 flex flex-col items-center gap-2 text-center">
            <CalendarCheck className="size-8 text-stone-300" aria-hidden="true" />
            <p className="text-sm font-medium text-stone-700">No bookings yet</p>
            <p className="text-xs text-stone-400">Explore catering packages to book your first event.</p>
            <Link
              href="/dashboard/customer/packages"
              className="mt-1 rounded-full bg-emerald-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Explore Packages
            </Link>
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-stone-100">
            {stats.recentBookings.map((booking) => (
              <li key={booking._id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-stone-800">{booking.packageName}</p>
                  <p className="text-xs text-stone-400">
                    {new Date(booking.eventDate).toLocaleDateString()} · {booking.guestCount} guests · ৳
                    {booking.totalAmount.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <BookingStatusBadge status={booking.status} />
                  <Link
                    href={`/dashboard/customer/bookings/${booking._id}`}
                    className="text-xs font-medium text-emerald-800 hover:underline"
                  >
                    Details
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
