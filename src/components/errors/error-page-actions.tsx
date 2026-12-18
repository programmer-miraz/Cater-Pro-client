"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

// Error page-er dui button: primary link + go back.
export function ErrorPageActions({
  primaryLabel,
  primaryHref,
}: {
  primaryLabel: string;
  primaryHref: string;
}) {
  const router = useRouter();

  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <Link
        href={primaryHref}
        className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-emerald-900 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 sm:w-auto"
      >
        {primaryLabel}
      </Link>
      <button
        type="button"
        onClick={() => router.back()}
        className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-6 text-sm font-semibold text-stone-700 transition hover:border-emerald-800 hover:bg-emerald-50 hover:text-emerald-900 sm:w-auto"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Go Back
      </button>
    </div>
  );
}
