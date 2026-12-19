import { Suspense } from "react";

import Hero from "@/components/home/hero";
import { BrowseCategories, BrowseCategoriesSkeleton } from "@/components/home/browse-categories";
import { FeaturedPackages, FeaturedPackagesSkeleton } from "@/components/home/featured-packages";
import { FinalCta } from "@/components/home/final-cta";
import { HowItWorks } from "@/components/home/how-it-works";
import { Testimonials } from "@/components/home/testimonials";
import { WhyChooseCaterPro } from "@/components/home/why-choose";

export default function Home() {
  return (
    <>
      {/* Hero agei theke ache - static shell, tarpor data section stream hoy */}
      <Hero />

      <Suspense fallback={<FeaturedPackagesSkeleton />}>
        <FeaturedPackages />
      </Suspense>

      <Suspense fallback={<BrowseCategoriesSkeleton />}>
        <BrowseCategories />
      </Suspense>

      <HowItWorks />
      <WhyChooseCaterPro />

      {/* Review na thakle nijei kichu render kore na */}
      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>

      <FinalCta />
    </>
  );
}
