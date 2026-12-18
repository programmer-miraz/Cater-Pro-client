import {
  CalendarCheck,
  CalendarClock,
  Inbox,
  LayoutDashboard,
  Package,
  PackageSearch,
  Receipt,
  Tags,
  User,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import type { UserRole } from "@/lib/user-role";

export type DashboardNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

// Role onujai sidebar menu - Assignment 10-er dashboard structure onujai.
export const dashboardNav: Record<UserRole, DashboardNavItem[]> = {
  customer: [
    { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
    { label: "Explore Packages", href: "/dashboard/customer/packages", icon: PackageSearch },
    { label: "My Bookings", href: "/dashboard/customer/bookings", icon: CalendarCheck },
    { label: "Payment History", href: "/dashboard/customer/payments", icon: Receipt },
    { label: "Profile", href: "/dashboard/customer/profile", icon: User },
  ],
  manager: [
    { label: "Overview", href: "/dashboard/manager", icon: LayoutDashboard },
    { label: "My Packages", href: "/dashboard/manager/packages", icon: Package },
    { label: "Booking Requests", href: "/dashboard/manager/bookings", icon: Inbox },
    { label: "Event Progress", href: "/dashboard/manager/events", icon: CalendarClock },
    { label: "Payments & Revenue", href: "/dashboard/manager/payments", icon: Wallet },
    { label: "Profile", href: "/dashboard/manager/profile", icon: User },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Manage Managers", href: "/dashboard/admin/managers", icon: Users },
    { label: "Manage Customers", href: "/dashboard/admin/customers", icon: UserRound },
    { label: "Manage Packages", href: "/dashboard/admin/packages", icon: Package },
    { label: "Manage Categories", href: "/dashboard/admin/categories", icon: Tags },
    { label: "Manage Bookings", href: "/dashboard/admin/bookings", icon: CalendarCheck },
    { label: "Manage Transactions", href: "/dashboard/admin/transactions", icon: Receipt },
    { label: "Profile", href: "/dashboard/admin/profile", icon: User },
  ],
};

// Overview-er moto root route exact match, baki gulo prefix match.
export function isNavItemActive(pathname: string, item: DashboardNavItem) {
  const overviewHref = `/dashboard/${item.href.split("/")[2]}`;

  if (item.href === overviewHref) {
    return pathname === item.href;
  }

  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

