"use client";

import { LogOut } from "lucide-react";

import { useSignOut } from "@/hooks/use-sign-out";

// Sidebar footer: shudhu sign out button.
export function SidebarSignOut() {
  const { handleSignOut, isSigningOut, signOutError } = useSignOut();

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleSignOut}
        disabled={isSigningOut}
        className="flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50/60 text-[13px] font-medium text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0"
      >
        <LogOut className="size-4 shrink-0" aria-hidden="true" />
        <span className="group-data-[collapsible=icon]:hidden">
          {isSigningOut ? "Signing out..." : "Sign out"}
        </span>
      </button>

      {signOutError && (
        <p className="text-xs text-red-600 group-data-[collapsible=icon]:hidden" role="alert">
          {signOutError}
        </p>
      )}
    </div>
  );
}
