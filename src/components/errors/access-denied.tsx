"use client";

import { LockKeyhole } from "lucide-react";

import { useSession } from "@/lib/auth-client";
import { getDashboardHref } from "@/lib/user-role";
import { ErrorPageActions } from "@/components/errors/error-page-actions";
import { ErrorPageLayout } from "@/components/errors/error-page-layout";

// 403 page - "Go to My Dashboard" button role onujai jay.
export function AccessDenied() {
  const { data: session } = useSession();

  // Role verified session theke ashe - URL/frontend input theke na.
  const dashboardHref = getDashboardHref(session?.user);

  return (
    <ErrorPageLayout
      code="403"
      title="Access Denied"
      description="You don't have permission to access this page. Your account does not have the required access privileges."
    >
      <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
        <LockKeyhole className="size-3.5" aria-hidden="true" />
        Forbidden
      </span>
      <ErrorPageActions primaryLabel="Go to My Dashboard" primaryHref={dashboardHref} />
    </ErrorPageLayout>
  );
}
