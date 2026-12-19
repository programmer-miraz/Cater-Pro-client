import Image from "next/image";
import Link from "next/link";
import { AlertCircle, PackagePlus, Users, UtensilsCrossed } from "lucide-react";

import { ApprovalBadge } from "@/components/common/approval-badge";
import { DeletePackageButton } from "@/components/manager/delete-package-button";
import { EditPackageDialog } from "@/components/manager/edit-package-dialog";
import { serverApiFetch } from "@/lib/api-server";
import type { CateringPackage } from "@/lib/catering-types";

export const instant = false;

export default async function ManagerPackagesPage() {
  let packages: CateringPackage[] = [];
  let categories: string[] = [];
  let errorMessage = "";

  try {
    const [packagesResponse, categoriesResponse] = await Promise.all([
      serverApiFetch<CateringPackage[]>("/manager/packages"),
      serverApiFetch<string[]>("/packages/categories", { auth: false }),
    ]);
    packages = packagesResponse.data;
    categories = categoriesResponse.data;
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
        // Ek-ek kore nicher dike (single column horizontal rows)।
        <ul className="space-y-3">
          {packages.map((pkg) => (
            <li key={pkg._id}>
              <article className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center">
                {/* Bampashe image */}
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:aspect-[4/3] sm:w-40">
                  {pkg.image ? (
                    <Image
                      src={pkg.image}
                      alt={pkg.name}
                      fill
                      sizes="(min-width: 640px) 160px, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-stone-300">
                      <UtensilsCrossed className="size-8" aria-hidden="true" />
                    </div>
                  )}
                  {pkg.visible === false && (
                    <span className="absolute top-2 left-2 rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-semibold text-red-700 shadow-sm">
                      Hidden
                    </span>
                  )}
                </div>

                {/* Majhe info */}
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-stone-400">{pkg.category}</p>
                  <h3 className="line-clamp-1 text-sm font-semibold text-stone-900">{pkg.name}</h3>
                  <p className="line-clamp-2 text-xs text-stone-500">{pkg.description}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-semibold text-emerald-900">
                      ৳{pkg.pricePerPerson.toLocaleString()}
                      <span className="text-[10px] font-normal text-stone-400"> /person</span>
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-stone-400">
                      <Users className="size-3" aria-hidden="true" />
                      Min {pkg.minGuests} guests
                    </span>
                    <span className="text-[11px] text-stone-400">{pkg.menuItems.length} menu items</span>
                  </div>
                </div>

                {/* Danpashe: approval status upore, niche Edit + Delete */}
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <div className="flex items-center gap-1.5">
                    <ApprovalBadge status={pkg.approvalStatus} />
                    {pkg.visible === false && (
                      <span className="inline-flex rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-stone-600 uppercase ring-1 ring-stone-200">
                        Hidden
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <EditPackageDialog pkg={pkg} categories={categories} />
                    <DeletePackageButton packageId={pkg._id} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
