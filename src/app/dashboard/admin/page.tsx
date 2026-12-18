import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder";

// Role guard 403/redirect interrupt kore - tai instant validation opt-out.
export const instant = false;

export default function AdminOverview() {
  return (
    <DashboardPlaceholder
      title="Admin Overview"
      description="Platform-wide statistics for customers, managers, packages, bookings and revenue will appear here."
    />
  );
}
