import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Compass,
  CreditCard,
  Eye,
  HeartHandshake,
  PackageSearch,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Target,
  UtensilsCrossed,
} from "lucide-react";

import { Reveal } from "@/components/home/reveal";

export const metadata = { title: "About Us | CaterPro" };

const heroImage =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80";
const storyImage =
  "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80";

const workflow = [
  { icon: PackageSearch, title: "Explore Packages", text: "Browse approved catering packages with full menus." },
  { icon: UtensilsCrossed, title: "Choose a Package", text: "Compare per-person pricing and included dishes." },
  { icon: CalendarCheck, title: "Book Your Event", text: "Send event date, guests and requirements." },
  { icon: Compass, title: "Track Progress", text: "Follow every stage of your booking live." },
  { icon: CreditCard, title: "Pay After Completion", text: "Payment opens only once the event is Completed." },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Admin-Approved Packages",
    text: "Every package is reviewed before it appears publicly.",
  },
  {
    icon: ReceiptText,
    title: "Transparent Pricing",
    text: "Totals are calculated on the server from the package price and guest count.",
  },
  {
    icon: CalendarCheck,
    title: "Organized Bookings",
    text: "Requests, confirmations and event progress in one dashboard.",
  },
  {
    icon: CreditCard,
    title: "Verified Payments",
    text: "Secure Stripe payments, confirmed server-side after service completion.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-[#FCFBF7]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 right-0 size-[28rem] rounded-full bg-emerald-100/50 blur-3xl" />
          <div className="absolute bottom-0 left-0 size-72 rounded-full bg-cyan-100/40 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <Reveal>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-emerald-800 uppercase">
                <span className="size-1.5 rounded-full bg-[#B8893E]" aria-hidden="true" />
                About CaterPro
              </p>
              <h1 className="mt-6 text-4xl leading-[1.1] font-semibold tracking-tight text-stone-900 sm:text-5xl">
                Catering, organized from first idea to{" "}
                <span className="text-emerald-800">final course.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600">
                CaterPro is a catering service management platform that brings customers
                and professional catering businesses together in one place - discover
                packages, book events and follow every step of the journey.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/packages"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-900 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800"
                >
                  Explore Packages
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-stone-300 bg-white/70 px-6 text-sm font-semibold text-stone-700 transition hover:border-emerald-800 hover:bg-emerald-50 hover:text-emerald-900"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mx-auto w-full max-w-xl">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-stone-200/70">
                <Image
                  src={heroImage}
                  alt="Elegant catering table set for an event"
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-5 left-5 flex items-center gap-2.5 rounded-2xl border border-white/60 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm">
                <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-900 text-[#E7C37A]">
                  <HeartHandshake className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-stone-900">Made for your moments</p>
                  <p className="text-[11px] text-stone-500">Weddings, corporate events &amp; more</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Story ---------- */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-emerald-800 uppercase">
                Who We Are
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                One place for customers and catering businesses
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone-600 sm:text-[15px]">
                <p>
                  Booking catering for a wedding, birthday or corporate event usually
                  means calling several businesses, comparing menus on paper and losing
                  track of who confirmed what. CaterPro solves that by putting the whole
                  process on one platform.
                </p>
                <p>
                  Customers browse real packages with complete menus and honest
                  per-person pricing, send a booking request with their event details,
                  and follow the event as it moves from confirmation to completion.
                </p>
                <p>
                  Catering managers get their own dashboard to publish packages, respond
                  to requests and update event progress - while administrators keep the
                  platform organized and approved.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lg ring-1 ring-stone-200/70">
              <Image
                src={storyImage}
                alt="Beautifully arranged catering buffet"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Mission & Vision ---------- */}
      <section className="bg-[#FCFBF7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-xl text-center">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-emerald-800 uppercase">
                What Drives Us
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                Our mission &amp; vision
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-[1.5rem] bg-emerald-900 p-7 text-white shadow-lg">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-[#E7C37A] ring-1 ring-white/15">
                  <Target className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-50/80">
                  To make catering simple and trustworthy for everyone - clear package
                  information, an organized booking process and a payment flow that only
                  happens after the service is truly delivered.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col rounded-[1.5rem] border border-stone-200 bg-white p-7 shadow-sm">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
                  <Eye className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-stone-900">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">
                  A platform where every celebration can find the right catering partner
                  quickly, where catering businesses can manage their work professionally,
                  and where no one has to chase a booking through scattered messages.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- How CaterPro Works ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-2 text-center items-center">
              <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-emerald-800 uppercase">
                <span className="h-px w-6 bg-[#B8893E]" aria-hidden="true" />
                Simple Workflow
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                How CaterPro works
              </h2>
              <p className="max-w-xl text-sm text-stone-500">
                Five clear steps from browsing to a served event.
              </p>
            </div>
          </Reveal>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.06} className="h-full">
                  <div className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-[#FCFBF7] p-4 transition duration-300 hover:border-emerald-300 hover:bg-white hover:shadow-md motion-safe:hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-900 text-[#E7C37A] transition duration-300 group-hover:scale-110">
                        <step.icon className="size-4.5" aria-hidden="true" />
                      </span>
                      <span className="text-xl font-semibold text-stone-200 transition group-hover:text-[#E7C37A]">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[13px] font-semibold text-stone-900">{step.title}</h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-stone-500">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-center text-xs font-medium text-emerald-800">
              <Sparkles className="size-4 shrink-0" aria-hidden="true" />
              No advance payment - you pay the full amount only after your event is Completed.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Why Choose ---------- */}
      <section className="bg-[#FCFBF7]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-center gap-2 text-center">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-emerald-800 uppercase">
                The CaterPro Difference
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                Why choose CaterPro
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.05} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition duration-300 hover:border-emerald-300 hover:shadow-md motion-safe:hover:-translate-y-1">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 transition duration-300 group-hover:bg-emerald-900 group-hover:text-[#E7C37A]">
                    <value.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-stone-900">{value.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="bg-[#FCFBF7] pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-emerald-900 px-6 py-12 text-center sm:px-12 sm:py-16">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute -top-20 -right-16 size-64 rounded-full bg-emerald-800/60 blur-2xl" />
                <div className="absolute -bottom-24 -left-10 size-72 rounded-full bg-cyan-900/40 blur-2xl" />
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <h2 className="max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Find the perfect catering for your next celebration
                </h2>
                <p className="mt-2 max-w-md text-sm text-emerald-50/80">
                  Browse approved packages, compare menus and book with confidence.
                </p>
                <Link
                  href="/packages"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#E7C37A] px-7 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-black/20 transition hover:bg-[#d9b468]"
                >
                  Explore Catering Packages
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
