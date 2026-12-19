import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Reveal } from "@/components/home/reveal";

export function FinalCta() {
  return (
    <section className="bg-[#FCFBF7] pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-emerald-900 px-6 py-12 text-center sm:px-12 sm:py-16">
            {/* Subtle decorative circles */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -top-20 -right-16 size-64 rounded-full bg-emerald-800/60 blur-2xl" />
              <div className="absolute -bottom-24 -left-10 size-72 rounded-full bg-cyan-900/40 blur-2xl" />
              <div className="absolute top-6 left-10 size-2 rounded-full bg-[#E7C37A]/70" />
              <div className="absolute right-16 bottom-10 size-1.5 rounded-full bg-[#E7C37A]/60" />
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#E7C37A] uppercase">
                <Sparkles className="size-3.5" aria-hidden="true" />
                CaterPro
              </span>
              <h2 className="mt-4 max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Ready to make your next event deliciously memorable?
              </h2>
              <p className="mt-2 max-w-md text-sm text-emerald-50/80">
                Browse approved catering packages, compare menus and book with confidence.
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
                <Link
                  href="/packages"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#E7C37A] px-7 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-black/20 transition hover:bg-[#d9b468]"
                >
                  Explore Catering Packages
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                {/* Partner onboarding page nei - tai contact-e jai */}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-9 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:boder-white/50 hover:bg-white/20"
                >
                  Become a Catering Partner
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
