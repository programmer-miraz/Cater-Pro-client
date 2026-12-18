"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ChefHat } from "lucide-react";

// 403 / 404 duitor jonno common premium layout.
export function ErrorPageLayout({
  code,
  title,
  description,
  children,
}: {
  code: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FCFBF7] px-4 py-16">
      {/* Subtle decorative rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-100" />
        <div className="absolute top-1/2 left-1/2 size-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-100/70" />
        <div className="absolute top-20 right-10 size-40 rounded-full bg-cyan-100/40 blur-3xl" />
        <div className="absolute bottom-16 left-10 size-48 rounded-full bg-emerald-100/50 blur-3xl" />
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 flex w-full max-w-xl flex-col items-center text-center"
      >
        <Link
          href="/"
          className="mb-8 flex cursor-pointer items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
        >
          <span className="flex size-10 items-center justify-center rounded-2xl bg-emerald-900 text-[#E7C37A] shadow-sm">
            <ChefHat className="size-5" aria-hidden="true" />
          </span>
          <span className="text-[18px] font-semibold tracking-tight text-stone-900">
            Cater<span className="text-emerald-800">Pro</span>
          </span>
        </Link>

        <motion.p
          initial={reduceMotion ? false : { scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="bg-gradient-to-br from-emerald-900 via-emerald-700 to-cyan-600 bg-clip-text text-[7rem] leading-none font-bold tracking-tighter text-transparent select-none sm:text-[9rem]"
        >
          {code}
        </motion.p>

        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
          {title}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-500 sm:text-base">
          {description}
        </p>

        {children}
      </motion.div>

      <p className="relative z-10 mt-12 text-xs text-stone-300">
        CaterPro · Catering &amp; Events
      </p>
    </main>
  );
}
