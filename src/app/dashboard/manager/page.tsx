import { DashboardPlaceholder } from "@/components/dashboard/dashboard-placeholder";

// Role guard 403/redirect interrupt kore - tai instant validation opt-out.
export const instant = false;

export default function ManagerOverview() {
  return (
    <DashboardPlaceholder
      title="Manager Overview"
      description="Your packages, booking requests, confirmed events and revenue summary will appear here."
    />
  );
}
