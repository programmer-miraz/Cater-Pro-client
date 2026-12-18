"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { apiFetch } from "@/lib/api";
import type { BookingStatus } from "@/lib/catering-types";

type Action = {
  label: string;
  status: BookingStatus;
  style: "primary" | "danger";
};

// Assignment lifecycle onujai kon status theke ki kora jabe.
function getActions(status: BookingStatus): Action[] {
  if (status === "pending") {
    return [
      { label: "Accept Request", status: "confirmed", style: "primary" },
      { label: "Reject", status: "rejected", style: "danger" },
    ];
  }
  if (status === "confirmed") {
    return [{ label: "Start Preparation", status: "preparation", style: "primary" }];
  }
  if (status === "preparation") {
    return [{ label: "Mark In Progress", status: "in_progress", style: "primary" }];
  }
  if (status === "in_progress") {
    return [{ label: "Mark Completed", status: "completed", style: "primary" }];
  }
  return [];
}

export function BookingDecisionButtons({
  bookingId,
  status,
}: {
  bookingId: string;
  status: BookingStatus;
}) {
  const router = useRouter();
  const [busyStatus, setBusyStatus] = useState<BookingStatus | null>(null);

  const actions = getActions(status);

  async function handleAction(action: Action) {
    // Confirm alert chara - click korlei action hobe।
    setBusyStatus(action.status);

    // Click korar sathe sathe toast - response asar por success/error-e update hoy।
    const toastId = toast.loading("Updating booking...");

    try {
      await apiFetch(`/manager/bookings/${bookingId}/status`, {
        method: "PATCH",
        body: { status: action.status },
      });
      toast.success(`Booking updated: ${action.status.replace("_", " ")}`, { id: toastId });
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not update the booking.", {
        id: toastId,
      });
    } finally {
      setBusyStatus(null);
    }
  }

  if (actions.length === 0) {
    return (
      <p className="text-xs text-stone-400">No action available for status “{status}”.</p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action) => (
        <button
          key={action.status}
          type="button"
          disabled={busyStatus !== null}
          onClick={() => handleAction(action)}
          className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
            action.style === "danger"
              ? "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
              : "bg-emerald-900 text-white hover:bg-emerald-800"
          }`}
        >
          {busyStatus === action.status ? "Updating..." : action.label}
        </button>
      ))}
    </div>
  );
}
