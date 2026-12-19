import Link from "next/link";
import { AlertCircle, ArrowRight, PackageSearch } from "lucide-react";

import { PackageCard } from "@/components/packages/package-card";
import { Reveal } from "@/components/home/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import { serverApiFetch } from "@/lib/api-server";
import type { CateringPackage } from "@/lib/catering-types";

// Loading-er somoy Suspense fallback hisebe dekhabe।
export function FeaturedPackagesSkeleton() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="mx-auto h-8 w-64 animate-pulse rounded bg-stone-100" />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <div className="aspect-[16/10] animate-pulse bg-stone-100" />
            <div className="space-y-2 p-4">
              <div className="h-4 w-2/3 animate-pulse rounded bg-stone-100" />
              <div className="h-3 w-full animate-pulse rounded bg-stone-100" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-stone-100" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Backend theke asol package (public API already approved+visible gulo dey)।
export async function FeaturedPackages() {
  let packages: CateringPackage[] = [];
  let errorMessage = "";

  try {
    const response = await serverApiFetch<CateringPackage[]>(
      "/packages?limit=6&sort=newest",
      { auth: false }
    );
    packages = response.data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load packages.";
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHeading
            eyebrow="Featured Packages"
            title="Handpicked catering experiences"
            description="Approved packages from our catering partners, with full menus and transparent per-person pricing."
            align="left"
          />
          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 transition hover:border-emerald-800 hover:bg-emerald-50 hover:text-emerald-900"
          >
            View All Packages
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>

      {errorMessage ? (
        <div className="mt-8 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : packages.length === 0 ? (
        <div className="mt-8 flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <PackageSearch className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No packages available yet</p>
          <p className="text-xs text-stone-400">New catering packages will appear here soon.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <Reveal key={pkg._id} delay={index * 0.06}>
              <PackageCard pkg={pkg} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
