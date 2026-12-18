"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { toast } from "sonner";

import { apiFetch, ApiClientError } from "@/lib/api";

type CheckoutResponse = {
  url: string;
  sessionId: string;
  amount: number;
  currency: string;
};

// Backend checkout session banale Stripe-er payment page-e pathai।
export function PayNowButton({ bookingId, amount }: { bookingId: string; amount: number }) {
  const [isRedirecting, setIsRedirecting] = useState(false);

  async function handlePay() {
    if (isRedirecting) return;
    setIsRedirecting(true);

    try {
      const response = await apiFetch<CheckoutResponse>("/payments/checkout", {
        method: "POST",
        body: { bookingId },
      });

      if (!response.data?.url) {
        toast.error("Could not start the payment. Please try again.");
        return;
      }

      // Stripe-er hosted checkout page।
      window.location.href = response.data.url;
    } catch (caught) {
      toast.error(
        caught instanceof ApiClientError ? caught.message : "Could not start the payment."
      );
      setIsRedirecting(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handlePay}
      disabled={isRedirecting}
      className="mt-3 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-900 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <CreditCard className="size-4" aria-hidden="true" />
      {isRedirecting ? "Redirecting to payment..." : `Pay Now · ৳${amount.toLocaleString()}`}
    </button>
  );
}
