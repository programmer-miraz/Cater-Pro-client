import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { normalizeRole, type UserRole } from "@/lib/user-role";

// Server component-এ ব্যবহারের জন্য: লগইন না থাকলে /login-এ, আর
// ভুল রোল হলে নিজের ড্যাশবোর্ডে পাঠিয়ে দেয়।
export async function requireRole(allowedRole: UserRole) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/login");
  }

  const actualRole = normalizeRole(session.user);

  if (actualRole !== allowedRole) {
    redirect(`/dashboard/${actualRole}`);
  }

  return session;
}
