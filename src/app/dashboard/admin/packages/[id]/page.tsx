import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChefHat, UtensilsCrossed } from "lucide-react";

import { ApprovalBadge } from "@/components/common/approval-badge";
import { PackageAdminActions } from "@/components/admin/package-admin-actions";
import { PackageForm } from "@/components/manager/package-form";
import { serverApiFetch } from "@/lib/api-server";
import type { CateringPackage } from "@/lib/catering-types";

export const instant = false;

export default async function AdminPackageDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let pkg: CateringPackage;
  try {
    pkg = (await serverApiFetch<CateringPackage>(`/admin/packages/${id}`)).data;
  } catch {
    notFound();
  }

  let categories: string[] = [];
  try {
    categories = (await serverApiFetch<string[]>("/packages/categories", { auth: false })).data;
  } catch {
    categories = [];
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link
        href="/dashboard/admin/packages"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-emerald-800"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Manage Packages
      </Link>

      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="relative aspect-[16/6] w-full bg-stone-100">
          {pkg.image ? (
            <Image src={pkg.image} alt={pkg.name} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-stone-300">
              <UtensilsCrossed className="size-10" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="space-y-4 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium text-stone-400">{pkg.category}</p>
              <h2 className="text-xl font-semibold tracking-tight text-stone-900">{pkg.name}</h2>
            </div>
            <div className="flex items-center gap-1.5">
              <ApprovalBadge status={pkg.approvalStatus} />
              {pkg.visible === false && (
                <span className="rounded-full bg-stone-800 px-2.5 py-1 text-[10px] font-semibold text-white uppercase">
                  Hidden
                </span>
              )}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-stone-600">{pkg.description}</p>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg bg-stone-100 px-2.5 py-1 font-medium text-stone-700">
              ৳{pkg.pricePerPerson.toLocaleString()} / person
            </span>
            <span className="rounded-lg bg-stone-100 px-2.5 py-1 font-medium text-stone-700">
              Min {pkg.minGuests} guests
            </span>
            <span className="rounded-lg bg-stone-100 px-2.5 py-1 font-medium text-stone-700">
              {pkg.menuItems.length} menu items
            </span>
            {pkg.createdAt && (
              <span className="rounded-lg bg-stone-100 px-2.5 py-1 font-medium text-stone-700">
                Created {new Date(pkg.createdAt).toLocaleDateString()}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-stone-50 p-3 text-sm text-stone-600">
            <ChefHat className="size-4 text-emerald-800" aria-hidden="true" />
            {pkg.manager
              ? <>Manager: <span className="font-semibold text-stone-800">{pkg.manager.name}</span> ({pkg.manager.email})</>
              : "No manager assigned"}
          </div>

          {pkg.additionalInfo && (
            <p className="rounded-lg bg-amber-50/70 p-3 text-xs text-amber-900">{pkg.additionalInfo}</p>
          )}

          <div>
            <h3 className="text-sm font-semibold text-stone-900">Approval &amp; Actions</h3>
            <div className="mt-2">
              <PackageAdminActions
                packageId={pkg._id}
                approvalStatus={pkg.approvalStatus ?? "approved"}
                visible={pkg.visible !== false}
              />
            </div>
            <p className="mt-2 text-[11px] text-stone-400">
              Approved + visible packages are the only ones shown in public browsing.
            </p>
          </div>

          <div>
            <h3 className="mt-2 text-sm font-semibold text-stone-900">Included Menu Items</h3>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {pkg.menuItems.map((item, index) => (
                <li key={`${item.name}-${index}`} className="rounded-lg border border-stone-100 bg-stone-50 px-3 py-2">
                  <p className="text-xs font-semibold text-stone-800">{item.name}</p>
                  {item.category && (
                    <p className="text-[10px] font-medium text-emerald-700 uppercase">{item.category}</p>
                  )}
                  {item.description && <p className="text-[11px] text-stone-500">{item.description}</p>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Admin full-field edit - manager form-er moto same validation backend-e */}
      <div>
        <h2 className="mb-3 text-lg font-semibold tracking-tight text-stone-900">Edit Package</h2>
        <PackageForm pkg={pkg} categories={categories} apiBase="/admin/packages" />
      </div>
    </div>
  );
}
