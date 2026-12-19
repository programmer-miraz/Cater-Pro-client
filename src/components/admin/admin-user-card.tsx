import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserRoleActions } from "@/components/admin/user-role-actions";
import type { AdminUser } from "@/lib/catering-types";

function getInitials(name: string | null | undefined) {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

// Manager ba customer list-er ekta row - duijaygay same design।
export function AdminUserCard({ user }: { user: AdminUser }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex min-w-0 items-center gap-3">
        <Avatar size="lg" className="shrink-0">
          <AvatarImage src={user.image ?? undefined} alt={user.name || "User"} />
          <AvatarFallback className="bg-emerald-100 text-sm font-semibold text-emerald-900">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-stone-900">
            {user.name || "Unnamed user"}
          </p>
          <p className="truncate text-xs text-stone-500">{user.email}</p>
          <p className="text-[11px] text-stone-400">
            Joined {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "unknown"} ·{" "}
            <span className="font-semibold tracking-wide text-emerald-700 uppercase">{user.role}</span>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <UserRoleActions userId={user.id} userName={user.name || user.email} currentRole={user.role} />
        <Link
          href={`/dashboard/admin/users/${user.id}`}
          className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
        >
          Details
          <ArrowRight className="size-3" aria-hidden="true" />
        </Link>
      </div>
    </li>
  );
}
