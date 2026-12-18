"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { apiFetch } from "@/lib/api";

type RoleAction = { role: "customer" | "manager" | "admin"; label: string };

// Kon role theke kon role-e jawa jabe - assignment onujai।
function getRoleActions(currentRole: string): RoleAction[] {
  if (currentRole === "customer") {
    return [
      { role: "manager", label: "Make Manager" },
      { role: "admin", label: "Make Admin" },
    ];
  }
  if (currentRole === "manager") {
    return [{ role: "customer", label: "Remove Manager" }];
  }
  return [];
}

export function UserRoleActions({
  userId,
  userName,
  currentRole,
}: {
  userId: string;
  userName: string;
  currentRole: string;
}) {
  const router = useRouter();
  const [busyRole, setBusyRole] = useState<string | null>(null);

  const actions = getRoleActions(currentRole);
  if (actions.length === 0) return null;

  async function changeRole(action: RoleAction) {
    // Sensitive action - confirm nai।
    const confirmed = window.confirm(
      `${action.label}: ${userName}? Their access will change immediately.`
    );
    if (!confirmed) return;

    setBusyRole(action.role);
    const toastId = toast.loading("Updating role...");

    try {
      // Role backend-e validate hoy - frontend value trust kora hoy na।
      await apiFetch(`/admin/users/${userId}/role`, {
        method: "PATCH",
        body: { role: action.role },
      });
      toast.success(`${userName} is now ${action.role}`, { id: toastId });
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not update role.", {
        id: toastId,
      });
    } finally {
      setBusyRole(null);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action) => (
        <button
          key={action.role}
          type="button"
          disabled={busyRole !== null}
          onClick={() => changeRole(action)}
          className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
            action.role === "customer"
              ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
              : action.role === "admin"
                ? "border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
                : "border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
          }`}
        >
          {busyRole === action.role ? "Updating..." : action.label}
        </button>
      ))}
    </div>
  );
}
