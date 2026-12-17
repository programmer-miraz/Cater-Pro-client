// session.user-এ role থাকলে সেটি ব্যবহার করি, না থাকলে customer ডিফল্ট।
// Role কখনো frontend থেকে সেট করা হয় না — backend/session-এ থেকেই আসে।
export function getDashboardHref(user: unknown) {
  const roleValue = (user as { role?: unknown } | null | undefined)?.role;
  const role = typeof roleValue === "string" ? roleValue.toLowerCase() : "";

  if (role === "admin") return "/dashboard/admin";
  if (role === "manager" || role === "catering-manager" || role === "catering_manager") {
    return "/dashboard/manager";
  }
  return "/dashboard/customer";
}

// profile route helper: customer → /dashboard/customer/profile, manager → /dashboard/manager/profile, admin → undefined
export function getProfileHref(user: unknown) {
  const roleValue = (user as { role?: unknown } | null | undefined)?.role;
  const role = typeof roleValue === "string" ? roleValue.toLowerCase() : "";

  if (role === "admin") return undefined; // admin profile route invent korte na
  if (role === "manager" || role === "catering-manager" || role === "catering_manager") {
    return "/dashboard/manager/profile";
  }
  return "/dashboard/customer/profile"; // customer
}
