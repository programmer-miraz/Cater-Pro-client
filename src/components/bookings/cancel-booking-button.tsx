"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { toast } from "sonner";

import { apiFetch } from "@/lib/api";

// Shudhu pending booking cancel kora jay - backend-o same rule enforce kore.
export function CancelBookingButton({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [isCancelling, setIsCancelling] = useState(false);
  const [error, setError] = useState("");

  async function handleCancel() {
    // Important action - tai age confirm nai.
    const confirmed = window.confirm("Cancel this booking request? This cannot be undone.");
    if (!confirmed) return;

    setError("");
    setIsCancelling(true);

    try {
      await apiFetch(`/bookings/my/${bookingId}/cancel`, { method: "PATCH" });
      toast.success("Booking request cancelled");
      router.refresh();
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Could not cancel the booking.";
      setError(message);
      toast.error(message);
    } finally {
      setIsCancelling(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleCancel}
        disabled={isCancelling}
        className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isCancelling ? "Cancelling..." : "Cancel Request"}
      </button>
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
