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
      className="ml-auto flex items-center gap-2.5 rounded-full border border-stone-200 bg-white py-1 pr-3 pl-1 shadow-sm"
      title={user?.email ?? undefined}
    >
      <Avatar size="sm" className="shrink-0 ring-2 ring-white">
        <AvatarImage src={user?.image ?? undefined} alt={user?.name ?? "User"} />
        <AvatarFallback className="bg-emerald-100 text-xs font-semibold text-emerald-900">
          {getInitials(user?.name)}
        </AvatarFallback>
      </Avatar>
      <div className="hidden min-w-0 sm:block">
        <p className="max-w-36 truncate text-[13px] leading-tight font-semibold text-stone-900">
          {user?.name ?? "User"}
        </p>
        <p className="text-[10px] leading-tight font-semibold tracking-[0.14em] text-emerald-700 uppercase">
          {role}
        </p>
      </div>
    </div>
  );
}
