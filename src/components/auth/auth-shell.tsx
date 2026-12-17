"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ChefHat, ShieldCheck, Sparkles, Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";

const heroImage =
  "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1400&q=80";

export function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M21.35 12.23c0-.68-.06-1.34-.18-1.97H12v3.73h5.24a4.48 4.48 0 0 1-1.94 2.94v2.44h3.14c1.84-1.69 2.91-4.19 2.91-7.14Z" />
      <path fill="#34A853" d="M12 21.6c2.62 0 4.82-.87 6.43-2.36l-3.14-2.44c-.87.59-1.98.94-3.29.94-2.53 0-4.67-1.71-5.43-4.01H3.34v2.52A9.6 9.6 0 0 0 12 21.6Z" />
      <path fill="#FBBC05" d="M6.57 13.73a5.76 5.76 0 0 1 0-3.66V7.55H3.34a9.6 9.6 0 0 0 0 8.63l3.23-2.45Z" />
      <path fill="#EA4335" d="M12 6.38c1.43 0 2.71.49 3.72 1.46l2.79-2.79A9.35 9.35 0 0 0 12 2.4a9.6 9.6 0 0 0-8.66 5.15l3.23 2.52C7.33 8.09 9.47 6.38 12 6.38Z" />
    </svg>
  );
}

export function GoogleButton({
  onClick,
  disabled,
  label,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      disabled={disabled}
      onClick={onClick}
      className="h-11 w-full cursor-pointer rounded-xl border-stone-300 bg-white text-sm font-medium text-stone-700 transition hover:border-emerald-800 hover:bg-emerald-50 hover:text-emerald-900 disabled:cursor-not-allowed"
    >
      <GoogleIcon className="size-4" />
      {label}
    </Button>
  );
}

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex min-h-screen bg-[#FCFBF7]">
      <section className="flex w-full items-center justify-center px-5 py-10 sm:px-10 lg:w-[54%] lg:px-16 xl:px-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
          >
            <span className="flex size-10 items-center justify-center rounded-2xl bg-emerald-900 text-[#E7C37A] shadow-sm">
              <ChefHat className="size-5" aria-hidden="true" />
            </span>
            <span className="text-[18px] font-semibold tracking-tight text-stone-900">
              Cater<span className="text-emerald-800">Pro</span>
            </span>
          </Link>

          <h1 className="mt-8 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-stone-500">{subtitle}</p>

          <div className="mt-8">{children}</div>
          <div className="mt-6 text-center text-sm text-stone-500">{footer}</div>
        </motion.div>
      </section>

      <motion.aside
        initial={reduceMotion ? false : { opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: reduceMotion ? 0 : 0.1 }}
        className="relative hidden overflow-hidden bg-emerald-900 lg:flex lg:w-[46%]"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${heroImage}")` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/70 to-emerald-950/40" />

        <div className="relative z-10 flex h-full w-full flex-col justify-between p-10 xl:p-14">
          <div className="flex items-center gap-2 text-sm font-medium tracking-wide text-[#E7C37A]">
            <Sparkles className="size-4" />
            Premium catering, made simple
          </div>

          <div>
            <p className="max-w-md text-3xl leading-tight font-semibold text-white xl:text-4xl">
              Every great event starts with great food.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-emerald-50/80">
              Discover curated catering packages, compare menus, and book with confidence —
              all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {[
                { icon: ShieldCheck, text: "Verified partners" },
                { icon: Wallet, text: "Transparent pricing" },
                { icon: ChefHat, text: "Custom menus" },
              ].map((item) => (
                <span
                  key={item.text}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white backdrop-blur-sm"
                >
                  <item.icon className="size-3.5" />
                  {item.text}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs tracking-wide text-emerald-50/60">
            CaterPro · Catering &amp; Events
          </p>
        </div>
      </motion.aside>
    </div>
  );
}
