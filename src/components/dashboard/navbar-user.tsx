"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSession } from "@/lib/auth-client";
import { normalizeRole } from "@/lib/user-role";

function getInitials(name: string | null | undefined) {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

// Dashboard navbar-e logged in user-er choto profile (session theke).
export function NavbarUser() {
  const { data: session } = useSession();

  const user = session?.user;
  const role = normalizeRole(user);

  return (
    <div
      className="ml-auto flex min-w-0 items-center gap-2 rounded-full border border-stone-200 bg-white py-1 pr-2 pl-1 shadow-sm sm:gap-2.5 sm:pr-3"
      title={user?.email ?? undefined}
    >
      <Avatar size="sm" className="shrink-0 ring-2 ring-white">
        <AvatarImage src={user?.image ?? undefined} alt={user?.name ?? "User"} />
        <AvatarFallback className="bg-emerald-100 text-xs font-semibold text-emerald-900">
          {getInitials(user?.name)}
        </AvatarFallback>
      </Avatar>
      {/* Name + role mobile/tablet-eo dekhabe (chhoto size) */}
      <div className="min-w-0">
        <p className="max-w-24 truncate text-xs leading-tight font-semibold text-stone-900 sm:max-w-36 sm:text-[13px]">
          {user?.name ?? "User"}
        </p>
        <p className="text-[9px] leading-tight font-semibold tracking-[0.14em] text-emerald-700 uppercase sm:text-[10px]">
          {role}
        </p>
      </div>
    </div>
  );
}
