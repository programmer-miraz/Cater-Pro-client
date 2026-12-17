export type UserRole = "customer" | "manager" | "admin";

// session.user-এ role থাকলে সেটি ব্যবহার করি, না থাকলে customer ডিফল্ট।
// Role কখনো frontend থেকে সেট করা হয় না — backend/session-এ থেকেই আসে।
export function normalizeRole(user: unknown): UserRole {
  const roleValue = (user as { role?: unknown } | null | undefined)?.role;
  const role = typeof roleValue === "string" ? roleValue.toLowerCase() : "";

  if (role === "admin") return "admin";
  if (role === "manager" || role === "catering-manager" || role === "catering_manager") {
    return "manager";
  }
  return "customer";
}

export function getDashboardHref(user: unknown) {
  return `/dashboard/${normalizeRole(user)}`;
}

// profile route: customer → /dashboard/customer/profile, manager → /dashboard/manager/profile,
// admin → undefined (admin-এর জন্য আলাদা profile route এখনো নেই)।
export function getProfileHref(user: unknown) {
  const role = normalizeRole(user);
  if (role === "admin") return undefined;
  return `/dashboard/${role}/profile`;
}
