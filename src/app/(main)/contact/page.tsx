import Link from "next/link";
import { ArrowRight, CalendarCheck, CreditCard, Mail, MessageSquareText, UtensilsCrossed } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/home/reveal";

export const metadata = { title: "Contact Us | CaterPro" };

const helpTopics = [
  { icon: UtensilsCrossed, text: "Questions about catering packages and menus" },
  { icon: CalendarCheck, text: "Help with bookings and event changes" },
  { icon: CreditCard, text: "Payment, receipts and transaction issues" },
  { icon: MessageSquareText, text: "Partnership and feedback for CaterPro" },
];

export default function ContactPage() {
  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-[#FCFBF7]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 right-0 size-[26rem] rounded-full bg-emerald-100/50 blur-3xl" />
          <div className="absolute bottom-0 left-10 size-64 rounded-full bg-cyan-100/40 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-10 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-emerald-800 uppercase">
              <span className="size-1.5 rounded-full bg-[#B8893E]" aria-hidden="true" />
              Get in Touch
            </p>
            <h1 className="mx-auto mt-6 max-w-2xl text-4xl leading-[1.1] font-semibold tracking-tight text-stone-900 sm:text-5xl">
              Let&apos;s make your next event <span className="text-emerald-800">special.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-stone-600">
              A question about a package, a booking or a payment? Send us a message -
              we&apos;d love to help you plan something delicious.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Split layout: info + form ---------- */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <Reveal>
            <div className="flex h-full flex-col">
              <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
                We&apos;re here to help
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-500">
                Write to us about anything related to catering on CaterPro. Your message
                is saved securely and reviewed by our team.
              </p>

              <ul className="mt-6 space-y-3">
                {helpTopics.map((topic) => (
                  <li key={topic.text} className="flex items-center gap-3 rounded-xl border border-stone-200 bg-[#FCFBF7] px-4 py-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
                      <topic.icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm text-stone-600">{topic.text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <p className="text-xs font-medium tracking-wide text-stone-400 uppercase">
                  Looking for something else?
                </p>
                <Link
                  href="/packages"
                  className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:underline"
                >
                  Explore catering packages
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[1.5rem] border border-stone-200 bg-[#FCFBF7] p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-900 text-[#E7C37A]">
                  <Mail className="size-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-stone-900">Send us a message</h2>
                  <p className="text-xs text-stone-500">We usually reply as soon as possible.</p>
                </div>
              </div>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Small packages CTA ---------- */}
      <section className="bg-[#FCFBF7] pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm sm:flex-row sm:text-left">
              <div>
                <h2 className="text-sm font-semibold text-stone-900">Planning an event already?</h2>
                <p className="mt-1 text-xs text-stone-500">
                  Browse approved packages with full menus and transparent pricing.
                </p>
              </div>
              <Link
                href="/packages"
                className="group inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-emerald-900 px-5 text-xs font-semibold text-white transition hover:bg-emerald-800"
              >
                View Packages
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
