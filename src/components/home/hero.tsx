"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight, CalendarHeart, PlayCircle, Sparkles, UtensilsCrossed } from "lucide-react";

import { Button } from "@/components/ui/button";

const heroImage =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=80";

// Parent-e staggerChildren dile shishu item-gulo pala pala fade-in hobe.
const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Hero() {
  // User OS-e reduced motion chalu rakhle animation bondho thakbe.
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-stone-950">
      {/* ---------- Full-width background image ---------- */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Text portar upor dark overlay - porle text clear hoy. */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/65 to-stone-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-transparent to-stone-950/30" />
      </motion.div>

      {/* ---------- Content on top of the image ---------- */}
      <div className="relative mx-auto flex min-h-[78vh] w-full max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="max-w-2xl"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#E7C37A] uppercase backdrop-blur-sm"
          >
            <span className="size-1.5 rounded-full bg-[#E7C37A]" aria-hidden="true" />
            Premium Catering Services
          </motion.p>

          <motion.h1
            variants={item}
            id="hero-heading"
            className="mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl xl:text-6xl"
          >
            Make Every Occasion{" "}
            <span className="text-[#E7C37A]">Deliciously Memorable.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-stone-200/90"
          >
            Discover exceptional catering experiences for weddings, corporate events,
            and special celebrations. Find the perfect package and let us make your
            event unforgettable.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              size="lg"
              className="group h-12 cursor-pointer rounded-full bg-[#E7C37A] px-7 text-sm font-semibold text-emerald-950 shadow-lg shadow-black/20 transition hover:bg-[#d9b468]"
              render={<Link href="/packages" />}
              nativeButton={false}
            >
              Explore Packages
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 cursor-pointer rounded-full border-white/30 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/60 hover:bg-white/20 hover:text-white"
              render={<Link href="#how-it-works" />}
              nativeButton={false}
            >
              <PlayCircle className="size-4" aria-hidden="true" />
              How It Works
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-stone-300"
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles className="size-4 text-[#E7C37A]" aria-hidden="true" />
              Made for your special moments
            </span>
            <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />
            <span className="text-xs tracking-wide text-stone-400">
              Weddings · Corporate events · Birthdays
            </span>
          </motion.div>
        </motion.div>

        {/* Floating glass card - kono fake rating/number nei. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: reduceMotion ? 0 : 0.8 }}
          className="mt-14 flex w-full max-w-sm items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:mt-16 lg:absolute lg:right-8 lg:bottom-16 lg:mt-0"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E7C37A] text-emerald-950">
            <UtensilsCrossed className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white">Perfect for every occasion</p>
            <p className="text-xs text-stone-300">
              Curated menus for weddings, corporate dinners &amp; celebrations
            </p>
          </div>
        </motion.div>

        {/* Choto event-type chips - desktop-e niche dane. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: reduceMotion ? 0 : 1.1 }}
          aria-hidden="true"
          className="absolute bottom-6 left-8 hidden items-center gap-2 text-[11px] tracking-wide text-stone-400 xl:flex"
        >
          <CalendarHeart className="size-3.5" />
          Booking made simple
        </motion.div>
      </div>
    </section>
  );
}
