import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Cake,
  Gem,
  Home,
  Trees,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/home/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import { serverApiFetch } from "@/lib/api-server";

// Category namer upor base kore icon - na mille generic icon।
const categoryIcons: { match: RegExp; icon: LucideIcon; tone: string }[] = [
  { match: /wedding/i, icon: Gem, tone: "bg-rose-50 text-rose-700" },
  { match: /corporate/i, icon: Briefcase, tone: "bg-sky-50 text-sky-700" },
  { match: /birthday/i, icon: Cake, tone: "bg-amber-50 text-amber-700" },
  { match: /outdoor/i, icon: Trees, tone: "bg-emerald-50 text-emerald-700" },
  { match: /family/i, icon: Home, tone: "bg-cyan-50 text-cyan-700" },
];

function getCategoryStyle(name: string) {
  return (
    categoryIcons.find((entry) => entry.match.test(name)) ?? {
      icon: UtensilsCrossed,
      tone: "bg-stone-100 text-stone-600",
    }
  );
}

export function BrowseCategoriesSkeleton() {
  return (
    <section className="bg-white" aria-hidden="true">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto h-8 w-56 animate-pulse rounded bg-stone-100" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="h-28 animate-pulse rounded-2xl bg-stone-100" />
          ))}
        </div>
      </div>
    </section>
  );
}

export async function BrowseCategories() {
  let categories: string[] = [];

  try {
    // Admin-managed + package-e used hocche ei list।
    categories = (await serverApiFetch<string[]>("/packages/categories", { auth: false })).data;
  } catch {
    categories = [];
  }

  if (categories.length === 0) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Browse by Category"
            title="Find catering for your kind of event"
            description="Jump straight to the packages that match your occasion."
          />
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => {
            const style = getCategoryStyle(category);
            const Icon = style.icon;

            return (
              <Reveal key={category} delay={index * 0.05}>
                <Link
                  href={`/packages?category=${encodeURIComponent(category)}`}
                  className="group flex h-full items-center gap-3 rounded-2xl border border-stone-200 bg-[#FCFBF7] p-4 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                >
                  <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${style.tone}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-stone-900">{category}</p>
                    <p className="text-[11px] text-stone-400">View packages</p>
                  </div>
                  <ArrowRight className="ml-auto size-4 shrink-0 text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-emerald-700" aria-hidden="true" />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
