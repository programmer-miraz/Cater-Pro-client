"use client";

import confetti from "canvas-confetti";
import { useEffect } from "react";

// useEffect ekhane essential: page mount howar ~1 second por ekbar confetti
// fire korte hobe. Eta render-er side effect - kono click/event handler nei,
// tai event handler diye kora jay na।
export function PaymentConfetti() {
  useEffect(() => {
    // Reduced motion preference respect kori।
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = setTimeout(() => {
      // Brand colors: emerald + cyan + brass gold।
      const colors = ["#065f46", "#10b981", "#0ea5e9", "#22d3ee", "#E7C37A"];

      // Dui pas (left ar right) theke centre-er dike burst।
      const burst = (originX: number) =>
        confetti({
          particleCount: 90,
          angle: originX < 0.5 ? 60 : 120,
          spread: 65,
          startVelocity: 45,
          origin: { x: originX, y: 0.7 },
          colors,
          scalar: 0.9,
          // 60 frames ≈ 1 second - kagoj 1 second dhore pore।
          ticks: 60,
          gravity: 0.9,
          disableForReducedMotion: true,
        });

      burst(0); // left theke
      burst(1); // right theke
    }, 1000);

    // Unmount hole timer cancel - jate bhul kono jaygay na chole।
    return () => clearTimeout(timer);
    // Empty dependency array: shudhu ekbar chalbe, re-render-e noy।
  }, []);

  return null;
}
