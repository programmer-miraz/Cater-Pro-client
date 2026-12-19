import { CalendarCheck, CreditCard, Search, Send } from "lucide-react";

import { Reveal } from "@/components/home/reveal";
import { SectionHeading } from "@/components/home/section-heading";

// Assignment-er asol workflow onujai step gulo।
const steps = [
  {
    icon: Search,
    title: "Explore Packages",
    description: "Browse approved catering packages with full menus and per-person pricing.",
  },
  {
    icon: Send,
    title: "Submit Your Request",
    description:
      "Choose your event date, guest count and requirements. The total is calculated automatically by the server.",
  },
  {
    icon: CalendarCheck,
    title: "Manager Confirms",
    description:
      "The catering manager reviews and accepts your request, then prepares and delivers your event.",
  },
  {
    icon: CreditCard,
    title: "Pay After Completion",
    description:
      "Payment opens only after the event is marked Completed - a single full payment, no advance or partial payment.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-[#FCFBF7]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How It Works"
            title="Booking catering in four simple steps"
            description="From browsing to a served event - and you pay only after your event is completed."
          />
        </Reveal>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.07} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition duration-300 hover:border-emerald-300 hover:shadow-lg motion-safe:hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-900 text-[#E7C37A] transition duration-300 group-hover:scale-110 group-hover:bg-emerald-800">
                      <step.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-2xl font-semibold text-stone-200 transition duration-300 group-hover:text-[#E7C37A]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-stone-900 transition group-hover:text-emerald-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">{step.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
