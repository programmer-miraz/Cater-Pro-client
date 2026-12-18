import Image from "next/image";
import Link from "next/link";
import { AlertCircle, PackagePlus, UtensilsCrossed } from "lucide-react";

import { serverApiFetch } from "@/lib/api-server";
import type { CateringPackage } from "@/lib/catering-types";

export const instant = false;

export default async function ManagerPackagesPage() {
  let packages: CateringPackage[] = [];
  let errorMessage = "";

  try {
    packages = (await serverApiFetch<CateringPackage[]>("/manager/packages")).data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load your packages.";
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-stone-900">My Packages</h2>
          <p className="text-sm text-stone-500">Create and manage your catering packages.</p>
        </div>
        <Link
          href="/dashboard/manager/packages/new"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
        >
          <PackagePlus className="size-4" aria-hidden="true" />
          New Package
        </Link>
      </div>

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : packages.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <UtensilsCrossed className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No packages yet</p>
          <p className="text-xs text-stone-400">Create your first catering package to start receiving bookings.</p>
          <Link
            href="/dashboard/manager/packages/new"
            className="mt-1 rounded-full bg-emerald-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Create Package
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {packages.map((pkg) => (
            <article
              key={pkg._id}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative aspect-[16/9] w-full bg-stone-100">
                {pkg.image ? (
                  <Image src={pkg.image} alt={pkg.name} fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-stone-300">
                    <UtensilsCrossed className="size-8" aria-hidden="true" />
                  </div>
                )}
                <span
                  className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[10px] font-semibold shadow-sm ${
                    pkg.visible === false ? "bg-red-50 text-red-700" : "bg-white/95 text-emerald-800"
                  }`}
                >
                  {pkg.visible === false ? "Archived" : "Public"}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <p className="text-[11px] font-medium text-stone-400">{pkg.category}</p>
                <h3 className="line-clamp-1 text-sm font-semibold text-stone-900">{pkg.name}</h3>
                <p className="line-clamp-2 text-xs text-stone-500">{pkg.description}</p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <p className="text-sm font-semibold text-emerald-900">
                    ৳{pkg.pricePerPerson.toLocaleString()}
                    <span className="text-[10px] font-normal text-stone-400"> /person</span>
                  </p>
                  <p className="text-[10px] text-stone-400">Min {pkg.minGuests} guests</p>
                </div>
                <Link
                  href={`/dashboard/manager/packages/${pkg._id}`}
                  className="mt-1 rounded-lg border border-stone-200 py-1.5 text-center text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
                >
                  Manage
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
