import Link from "next/link";
import { AlertCircle, CalendarCheck, Search } from "lucide-react";

import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { serverApiFetch } from "@/lib/api-server";
import type { AdminBooking } from "@/lib/catering-types";

export const instant = false;

const statusFilters = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "preparation", label: "Preparation" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "rejected", label: "Rejected" },
];

function first(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

export default async function AdminBookingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const search = first(resolved.search) ?? "";
  const status = first(resolved.status) ?? "";
  const page = first(resolved.page) ?? "1";

  const params = new URLSearchParams({ page, limit: "10" });
  if (search) params.set("search", search);
  if (status) params.set("status", status);

  let bookings: AdminBooking[] = [];
  let meta = { total: 0, page: 1, totalPages: 1 };
  let counts: Record<string, number> = {};
  let errorMessage = "";

  try {
    const response = await serverApiFetch<AdminBooking[]>(`/admin/bookings?${params.toString()}`);
    bookings = response.data;
    meta = response.meta ?? meta;
    counts = (response.meta as { counts?: Record<string, number> } | undefined)?.counts ?? {};
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load bookings.";
  }

  const filterHref = (value: string) => {
    const query = new URLSearchParams();
    if (value) query.set("status", value);
    if (search) query.set("search", search);
    return `?${query.toString()}`;
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Manage All Bookings</h2>
        <p className="text-sm text-stone-500">Every booking across the platform, read-only monitoring.</p>
      </div>

      <form method="get" className="flex gap-2">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400" aria-hidden="true" />
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Search customer, email or package..."
            className="h-10 w-full rounded-lg border border-stone-200 bg-white pr-3 pl-9 text-sm outline-none focus:border-emerald-700"
          />
        </div>
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-lg bg-emerald-900 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap gap-1.5">
        {statusFilters.map((item) => (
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
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                status === item.value ? "bg-white/20 text-white" : "bg-stone-100 text-stone-500"
              }`}
            >
              {counts[item.value || "all"] ?? 0}
            </span>
          </Link>
        ))}
        <span className="ml-auto self-center text-xs text-stone-400">{meta.total} bookings</span>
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
          <p className="text-xs text-stone-400">Try a different filter or search.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {bookings.map((booking) => (
            <li
              key={booking._id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium tracking-wide text-stone-400 uppercase">
                  #{booking._id.slice(-8).toUpperCase()}
                </p>
                <p className="truncate text-sm font-semibold text-stone-900">{booking.packageName}</p>
                <p className="truncate text-xs text-stone-500">
                  {booking.customer?.name ?? "Customer"}
                  {booking.customer?.email ? ` · ${booking.customer.email}` : ""}
                </p>
                <p className="text-xs text-stone-500">
                  Manager: {booking.manager?.name ?? "—"} ·{" "}
                  {new Date(booking.eventDate).toLocaleDateString()} · {booking.guestCount} guests ·{" "}
                  <span className="font-semibold text-emerald-900">৳{booking.totalAmount.toLocaleString()}</span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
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
                <Link
                  href={`/dashboard/admin/bookings/${booking._id}`}
                  className="rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Details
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
                href={`?${new URLSearchParams({ ...(search ? { search } : {}), ...(status ? { status } : {}), page: String(meta.page - 1) })}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium hover:bg-stone-50"
              >
                Previous
              </Link>
            )}
            {meta.page < meta.totalPages && (
              <Link
                href={`?${new URLSearchParams({ ...(search ? { search } : {}), ...(status ? { status } : {}), page: String(meta.page + 1) })}`}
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
