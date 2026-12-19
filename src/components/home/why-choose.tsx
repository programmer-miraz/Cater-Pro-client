import {
  BadgeCheck,
  CalendarClock,
  LayoutDashboard,
  Lock,
  ReceiptText,
  UtensilsCrossed,
} from "lucide-react";

import { Reveal } from "@/components/home/reveal";
import { SectionHeading } from "@/components/home/section-heading";

// Shudhu asol feature - kono baniye bola stat/rating nei।
const features = [
  {
    icon: BadgeCheck,
    title: "Admin-Approved Packages",
    description: "Every package is reviewed and approved by the platform admin before it goes public.",
  },
  {
    icon: ReceiptText,
    title: "Transparent Pricing",
    description: "Per-person prices and server-calculated totals - no hidden charges or manual edits.",
  },
  {
    icon: Lock,
    title: "Secure Online Payments",
    description: "Full payment through Stripe after service completion, verified on the server.",
  },
  {
    icon: CalendarClock,
    title: "Track Every Stage",
    description: "Follow your booking: Request, Confirmed, Preparation, In Progress and Completed.",
  },
  {
    icon: UtensilsCrossed,
    title: "Flexible Menus",
    description: "Each package lists its included menu items so you know exactly what is served.",
  },
  {
    icon: LayoutDashboard,
    title: "Dedicated Dashboards",
    description: "Separate experiences for customers, catering managers and administrators.",
  },
];

export function WhyChooseCaterPro() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose CaterPro"
            title="Built for both customers and catering businesses"
            description="One platform to discover, book and manage catering - with clear pricing and real progress tracking."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.05} className="h-full">
              <div className="group flex h-full gap-3 rounded-2xl border border-stone-200 bg-[#FCFBF7] p-5 transition duration-300 hover:border-emerald-300 hover:bg-white hover:shadow-md motion-safe:hover:-translate-y-1">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800 transition duration-300 group-hover:scale-105 group-hover:bg-emerald-900 group-hover:text-[#E7C37A]">
                  <feature.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-stone-900 transition group-hover:text-emerald-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">{feature.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
