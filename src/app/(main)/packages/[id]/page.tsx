import Image from "next/image";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { ChefHat, Info, Users, UtensilsCrossed } from "lucide-react";

import { BookPackageButton } from "@/components/packages/book-package-button";

import { auth } from "@/lib/auth";
import { serverApiFetch } from "@/lib/api-server";
import type { CateringPackage } from "@/lib/catering-types";
import { normalizeRole } from "@/lib/user-role";

export const instant = false;

export default async function PackageDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Server-e verified session theke role - booking button-er jonno।
  const session = await auth.api.getSession({ headers: await headers() });
  // Guest hole link-i thakbe - dashboard guard take /login-e pathabe।
  const canBook = !session?.user || normalizeRole(session.user) === "customer";

  let pkg: CateringPackage;
  try {
    const response = await serverApiFetch<CateringPackage>(`/packages/${id}`, { auth: false });
    pkg = response.data;
  } catch {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm">
          <div className="relative aspect-[16/11] w-full">
            {pkg.image ? (
              <Image src={pkg.image} alt={pkg.name} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" priority />
            ) : (
              <div className="flex h-full items-center justify-center text-stone-300">
                <UtensilsCrossed className="size-12" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
            {pkg.category}
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">{pkg.name}</h1>
          <p className="text-sm leading-relaxed text-stone-600">{pkg.description}</p>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-stone-200 bg-white p-3">
              <p className="text-xs text-stone-400">Price per person</p>
              <p className="text-lg font-semibold text-emerald-900">
                ৳{pkg.pricePerPerson.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-3">
              <p className="flex items-center gap-1 text-xs text-stone-400">
                <Users className="size-3" aria-hidden="true" /> Minimum guests
              </p>
              <p className="text-lg font-semibold text-stone-900">{pkg.minGuests}</p>
            </div>
          </div>

          {pkg.businessName && (
            <div className="flex items-center gap-2 rounded-xl bg-stone-50 p-3 text-sm text-stone-600">
              <ChefHat className="size-4 text-emerald-800" aria-hidden="true" />
              Catering by <span className="font-semibold text-stone-800">{pkg.businessName}</span>
            </div>
          )}

          {pkg.additionalInfo && (
            <p className="flex items-start gap-2 rounded-xl bg-amber-50/60 p-3 text-xs text-amber-900">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {pkg.additionalInfo}
            </p>
          )}

          <BookPackageButton packageId={pkg._id} canBook={canBook} />
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">
          Included Menu ({pkg.menuItems.length} items)
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pkg.menuItems.map((menuItem, index) => (
            <article
              key={`${menuItem.name}-${index}`}
              className="flex h-full gap-3 rounded-xl border border-stone-200 bg-white p-3 shadow-sm"
            >
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-stone-100">
                {menuItem.image ? (
                  <Image src={menuItem.image} alt={menuItem.name} fill sizes="64px" className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-stone-300">
                    <UtensilsCrossed className="size-5" aria-hidden="true" />
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-stone-900">{menuItem.name}</p>
                {menuItem.category && (
                  <span className="text-[10px] font-medium tracking-wide text-emerald-700 uppercase">
                    {menuItem.category}
                  </span>
                )}
                <p className="line-clamp-2 text-xs text-stone-500">{menuItem.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
