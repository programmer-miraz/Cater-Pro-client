import Link from "next/link";
import { Quote, Sparkles } from "lucide-react";

import { Reveal } from "@/components/home/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import { serverApiFetch } from "@/lib/api-server";
import type { ReviewItem } from "@/lib/catering-types";

// Asol review na thakle section-i dekhai na - kono fake testimonial nei।
export async function Testimonials() {
  let reviews: ReviewItem[] = [];

  try {
    // Homepage-e max 6 review card।
    reviews = (await serverApiFetch<ReviewItem[]>("/reviews/latest?limit=6", { auth: false })).data;
  } catch {
    return null;
  }

  if (reviews.length === 0) return null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="What our customers say"
            description="Real reviews from completed and paid catering events."
          />
        </Reveal>

        {/* Responsive: mobile 1 column, tablet 2, desktop 3 */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Asol review na thakle placeholder card - kono fake testimonial nei */}
          {Array.from({ length: Math.max(0, 3 - reviews.length) }).slice(0, 2).map((_, index) => (
            <Reveal key={`placeholder-${index}`} delay={index * 0.06} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-stone-300 bg-white/60 p-5">
                <div>
                  <span className="flex size-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <Sparkles className="size-4" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-sm font-medium text-stone-600">
                    Your experience could be featured here.
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-400">
                    Customers can share a review after a completed and paid event.
                  </p>
                </div>
                <Link
                  href="/packages"
                  className="mt-4 inline-flex text-xs font-semibold text-emerald-800 hover:underline"
                >
                  Explore packages →
                </Link>
              </div>
            </Reveal>
          ))}

          {reviews.map((review, index) => (
            <Reveal key={review._id} delay={index * 0.06} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-stone-200 bg-[#FCFBF7] p-5">
                <Quote className="size-5 text-[#B8893E]" aria-hidden="true" />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-stone-600">
                  {review.comment}
                </blockquote>
                <figcaption className="mt-4 flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
                  <div>
                    <p className="text-sm font-semibold text-stone-900">{review.customerName}</p>
                    <p className="text-[11px] text-stone-400">{review.packageName}</p>
                  </div>
                  <span className="text-xs text-amber-600" aria-label={`${review.rating} out of 5 stars`}>
                    {"★".repeat(review.rating)}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
