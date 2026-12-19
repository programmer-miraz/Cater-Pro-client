
"use client";

import confetti from "canvas-confetti";
import { useEffect } from "react";

export function PaymentConfetti() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = setTimeout(() => {
      const colors = ["#065f46", "#10b981", "#0ea5e9", "#22d3ee", "#E7C37A"];

      const burst = (originX: number) =>
        confetti({
          particleCount: 250, // কাগজের সংখ্যা বাড়ানো হয়েছে
          angle: originX < 0.5 ? 60 : 120,
          spread: 90, // আরও বেশি ছড়িয়ে পড়বে
          startVelocity: 45,
          origin: { x: originX, y: 0.7 },
          colors,
          scalar: 1.1, // কাগজের size বাড়ানো হয়েছে
          ticks: 60, // প্রায় ১ সেকেন্ড animation
          gravity: 0.9,
          disableForReducedMotion: true,
        });

      burst(0);
      burst(1);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return null;
}
