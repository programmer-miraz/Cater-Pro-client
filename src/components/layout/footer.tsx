import Link from "next/link";
import { ArrowRight, ChefHat, Mail } from "lucide-react";

import { Reveal } from "@/components/home/reveal";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { SocialLinks } from "@/components/layout/social-links";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Catering Services", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Footer heading - dark background-e gold accent।
function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#E7C37A] uppercase">
      <span className="h-px w-5 bg-[#E7C37A]/60" aria-hidden="true" />
      {children}
    </h3>
  );
}

// Static page-e new Date() direct chole na - tai year cache kore rakhi।
async function getCurrentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="relative overflow-hidden bg-emerald-950 text-emerald-50">
      {/* Gold hairline - brand accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E7C37A]/70 to-transparent"
      />

      {/* Subtle decorative glow - hero/CTA-r moto */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-0 size-72 rounded-full bg-emerald-900/60 blur-3xl" />
        <div className="absolute -bottom-24 left-0 size-80 rounded-full bg-cyan-950/50 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
            {/* ---------- Brand ---------- */}
            <div className="md:col-span-2 lg:col-span-1">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C37A]"
              >
                <span className="flex size-10 items-center justify-center rounded-2xl bg-white/10 text-[#E7C37A] ring-1 ring-white/15">
                  <ChefHat className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="text-[18px] font-semibold tracking-tight text-white">
                    Cater<span className="text-[#E7C37A]">Pro</span>
                  </span>
                  <span className="mt-1 text-[9px] font-medium tracking-[0.22em] text-emerald-100/50 uppercase">
                    Catering &amp; Events
                  </span>
                </span>
              </Link>

              <p className="mt-5 text-[15px] font-medium text-white">
                Memorable events, deliciously catered.
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-emerald-100/60">
                CaterPro connects you with professional catering businesses - discover
                packages, compare menus and manage your bookings in one place.
              </p>
            </div>

            {/* ---------- Links + Categories ----------
                Mobile/tablet: pasapashi 2 column. Desktop: alada column. */}
            <div className="grid grid-cols-2 gap-8 md:col-span-2 lg:contents">
              <nav aria-label="Footer navigation">
                <FooterHeading>Quick Links</FooterHeading>
                <ul className="mt-5 space-y-3">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-emerald-100/70 transition hover:text-white hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Stay connected - social links */}
              <div>
                <FooterHeading>Stay Connected</FooterHeading>
                <p className="mt-5 text-sm leading-relaxed text-emerald-100/60">
                  Follow CaterPro for event inspiration and updates.
                </p>
                {/* Contact button, tar danpashe social icons - choto screen-e wrap hobe */}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-[#E7C37A] px-4 text-xs font-semibold text-emerald-950 shadow-sm transition hover:bg-[#d9b468] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C37A]"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    Contact Us
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                  <SocialLinks />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---------- Newsletter (UI only) ---------- */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-white">
              <Mail className="size-4 text-[#E7C37A]" aria-hidden="true" />
              Join our newsletter
            </p>
            <p className="mt-1 text-xs text-emerald-100/60">
              New packages, menus and event ideas - no spam.
            </p>
          </div>
          <NewsletterForm />
        </div>

        {/* ---------- Bottom ---------- */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-emerald-100/50 sm:flex-row sm:text-left">
          <p>© {year} CaterPro. All rights reserved.</p>
          <p>Built for customers, catering managers and administrators.</p>
        </div>
      </div>
    </footer>
  );
}
