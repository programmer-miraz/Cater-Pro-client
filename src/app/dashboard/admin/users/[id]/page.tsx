import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, CheckCircle2, Package, ShieldAlert } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ManagerStatusButton } from "@/components/admin/manager-status-button";
import { serverApiFetch } from "@/lib/api-server";
import type { AdminUserDetails } from "@/lib/catering-types";

export const instant = false;

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("");
}

// Manager ar Customer duijoner details-i ei ek page।
export default async function AdminUserDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let user: AdminUserDetails;
  try {
    user = (await serverApiFetch<AdminUserDetails>(`/admin/users/${id}`)).data;
  } catch {
    notFound();
  }

  const isManager = user.role === "manager";

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link
        href={isManager ? "/dashboard/admin/managers" : "/dashboard/admin/customers"}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-emerald-800"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to {isManager ? "Managers" : "Customers"}
      </Link>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar className="size-16">
              <AvatarImage src={user.image ?? undefined} alt={user.name} />
              <AvatarFallback className="bg-emerald-100 text-lg font-semibold text-emerald-900">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <h2 className="truncate text-xl font-semibold tracking-tight text-stone-900">
                {user.name || "Unnamed user"}
              </h2>
              <p className="truncate text-sm text-stone-500">{user.email}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-800 uppercase">
                  {user.role}
                </span>
                {user.emailVerified && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700">
                    <CheckCircle2 className="size-3" aria-hidden="true" /> verified
                  </span>
                )}
                {user.disabled && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-[10px] font-semibold text-red-700 uppercase">
                    <ShieldAlert className="size-3" aria-hidden="true" /> deactivated
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Shudhu manager account activate/deactivate kora jay */}
          {isManager && (
            <ManagerStatusButton
              userId={user.id}
              disabled={user.disabled}
              name={user.name || user.email}
            />
          )}
        </div>

        <dl className="mt-6 grid gap-3 border-t border-stone-100 pt-5 text-sm sm:grid-cols-3">
          <div className="flex items-start gap-2">
            <CalendarDays className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
            <div>
              <dt className="text-xs text-stone-400">Joined</dt>
              <dd className="font-medium text-stone-800">
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "unknown"}
              </dd>
            </div>
          </div>
          {isManager && (
            <div className="flex items-start gap-2">
              <Package className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
              <div>
                <dt className="text-xs text-stone-400">Packages</dt>
                <dd className="font-medium text-stone-800">{user.packageCount}</dd>
              </div>
            </div>
          )}
          <div className="flex items-start gap-2">
            <CalendarDays className="mt-0.5 size-4 text-emerald-700" aria-hidden="true" />
            <div>
              <dt className="text-xs text-stone-400">Bookings</dt>
              <dd className="font-medium text-stone-800">{user.bookingCount}</dd>
            </div>
          </div>
        </dl>
      </section>

      <p className="text-[11px] text-stone-400">
        Role changes are made from the {isManager ? "Managers" : "Customers"} list. A
        deactivated account cannot use the platform.
      </p>
    </div>
  );
}
