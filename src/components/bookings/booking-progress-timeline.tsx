import { Check, CircleDot, XCircle } from "lucide-react";

import type { BookingStatus } from "@/lib/catering-types";

// Assignment-er booking lifecycle.
const steps: { status: BookingStatus; label: string; description: string }[] = [
  { status: "pending", label: "Request Submitted", description: "Waiting for the catering manager to review." },
  { status: "confirmed", label: "Confirmed", description: "Manager accepted your booking request." },
  { status: "preparation", label: "Preparation", description: "The team is preparing for your event." },
  { status: "in_progress", label: "In Progress", description: "Catering service is being delivered." },
  { status: "completed", label: "Completed", description: "Your event has been served." },
];

export function BookingProgressTimeline({ status }: { status: BookingStatus }) {
  // Cancelled/rejected hole timeline-er bodole ekta notice dekhai.
  if (status === "cancelled" || status === "rejected") {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
        <XCircle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-red-800">
            {status === "cancelled" ? "Booking Cancelled" : "Request Rejected"}
          </p>
          <p className="text-xs text-red-600">
            {status === "cancelled"
              ? "This booking request was cancelled."
              : "The catering manager could not accept this request."}
          </p>
        </div>
      </div>
    );
  }

  const currentIndex = Math.max(0, steps.findIndex((step) => step.status === status));
  // Completed hole sob step-i done - sesh step-eo tick dekhabe, "Current" noy।
  const isFinished = status === "completed";

  return (
    <ol className="space-y-0">
      {steps.map((step, index) => {
        const isDone = isFinished || index < currentIndex;
        const isCurrent = !isFinished && index === currentIndex;
        const isLast = index === steps.length - 1;

        return (
          <li key={step.status} className="relative flex gap-3 pb-5 last:pb-0">
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute top-7 left-3 h-full w-px ${isDone ? "bg-emerald-500" : "bg-stone-200"}`}
              />
            )}
            <span
              className={`z-10 flex size-6 shrink-0 items-center justify-center rounded-full ring-2 ${
                isDone
                  ? "bg-emerald-600 text-white ring-emerald-100"
                  : isCurrent
                    ? "bg-emerald-900 text-white ring-emerald-100"
                    : "bg-white text-stone-300 ring-stone-200"
              }`}
            >
              {isDone ? (
                <Check className="size-3.5" aria-hidden="true" />
              ) : (
                <CircleDot className="size-3.5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0 pt-0.5">
              <p
                className={`text-sm font-semibold ${
                  isCurrent ? "text-emerald-900" : isDone ? "text-stone-800" : "text-stone-400"
                }`}
              >
                {step.label}
                {isCurrent && (
                  <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    Current
                  </span>
                )}
              </p>
              <p className="text-xs text-stone-400">{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
