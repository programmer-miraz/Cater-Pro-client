import { headers } from "next/headers";
import { forbidden, redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { normalizeRole, type UserRole } from "@/lib/user-role";

// Server component-er centralized guard:
// - login na thakle (401) -> /login
// - role na mille (403) -> forbidden() -> 403 Access Denied page
export async function requireRole(allowedRole: UserRole) {
  const session = await auth.api.getSession({ headers: await headers() });

  // Authentication age, tarpor authorization.
  if (!session) {
    redirect("/login");
  }

  // Admin deactivate kora account dashboard-e dhukte parbe na।
  if ((session.user as { disabled?: boolean | null }).disabled) {
    forbidden();
  }

  const actualRole = normalizeRole(session.user);

  if (actualRole !== allowedRole) {
    forbidden();
  }

  return session;
}
