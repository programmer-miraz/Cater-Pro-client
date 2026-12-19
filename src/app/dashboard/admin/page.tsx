import Link from "next/link";
import {
  AlertCircle,
  Banknote,
  CalendarCheck,
  CheckCircle2,
  ChefHat,
  ClipboardList,
  Hourglass,
  Package,
  Users,
} from "lucide-react";

import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { StatusBars } from "@/components/dashboard/status-bars";
import { serverApiFetch } from "@/lib/api-server";
import type { AdminOverview } from "@/lib/catering-types";

const statusLabels: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparation: "Preparation",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
  rejected: "Rejected",
};

export const instant = false;

const statCards = [
  { key: "totalCustomers", label: "Total Customers", icon: Users, tone: "bg-sky-50 text-sky-700", href: "/dashboard/admin/customers" },
  { key: "totalManagers", label: "Catering Managers", icon: ChefHat, tone: "bg-emerald-50 text-emerald-700", href: "/dashboard/admin/managers" },
  { key: "totalPackages", label: "Total Packages", icon: Package, tone: "bg-stone-100 text-stone-700", href: "/dashboard/admin/packages" },
  { key: "totalBookings", label: "Total Bookings", icon: ClipboardList, tone: "bg-cyan-50 text-cyan-700", href: "/dashboard/admin/bookings" },
  { key: "pendingBookings", label: "Pending Requests", icon: Hourglass, tone: "bg-amber-50 text-amber-700", href: "/dashboard/admin/bookings" },
  { key: "completedBookings", label: "Completed Bookings", icon: CheckCircle2, tone: "bg-green-50 text-green-700", href: "/dashboard/admin/bookings" },
  { key: "totalRevenue", label: "Verified Revenue (৳)", icon: Banknote, tone: "bg-emerald-50 text-emerald-700", href: "/dashboard/admin/transactions" },
] as const;

export default async function AdminOverviewPage() {
  let overview: AdminOverview | null = null;
  let errorMessage = "";

  try {
    overview = (await serverApiFetch<AdminOverview>("/admin/overview")).data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load the admin dashboard.";
  }

  if (errorMessage) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
        <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
        {errorMessage}
      </div>
    );
  }

  if (!overview) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Admin Overview</h2>
        <p className="text-sm text-stone-500">Platform-wide activity at a glance.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {statCards.map((card) => (
          <Link
            key={card.key}
            href={card.href}
            className="cursor-pointer rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow"
          >
            <span className={`inline-flex size-9 items-center justify-center rounded-xl ${card.tone}`}>
              <card.icon className="size-4.5" aria-hidden="true" />
            </span>
            <p className="mt-3 text-2xl font-semibold text-stone-900">
              {card.key === "totalRevenue"
                ? `৳${overview.totalRevenue.toLocaleString()}`
                : overview[card.key]}
            </p>
            <p className="text-xs text-stone-500">{card.label}</p>
          </Link>
        ))}
      </div>

      {/* Chart - asol booking status distribution */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-stone-900">Booking Status Distribution</h3>
        <div className="mt-4">
          <StatusBars
            data={Object.entries(statusLabels).map(([key, label]) => ({
              key,
              label,
              value: overview.bookingStatusCounts?.[key] ?? 0,
            }))}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-stone-900">Recent Bookings</h3>
          <Link href="/dashboard/admin/bookings" className="text-xs font-medium text-emerald-800 hover:underline">
            View all
          </Link>
        </div>

        {overview.recentBookings.length === 0 ? (
          <div className="mt-8 flex flex-col items-center gap-2 pb-4 text-center">
            <CalendarCheck className="size-8 text-stone-300" aria-hidden="true" />
            <p className="text-sm font-medium text-stone-700">No bookings yet</p>
            <p className="text-xs text-stone-400">Platform bookings will appear here.</p>
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-stone-100">
            {overview.recentBookings.map((booking) => (
              <li key={booking._id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-stone-800">{booking.packageName}</p>
                  <p className="text-xs text-stone-400">
                    {booking.customer?.name ?? "Customer"} ·{" "}
                    {new Date(booking.eventDate).toLocaleDateString()} · ৳
                    {booking.totalAmount.toLocaleString()}
                  </p>
                </div>
                <BookingStatusBadge status={booking.status} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="text-[11px] text-stone-400">
        Revenue counts only verified (paid) transactions · {overview.successfulTransactions} successful
        transaction{overview.successfulTransactions === 1 ? "" : "s"}
      </p>
    </div>
  );
}
