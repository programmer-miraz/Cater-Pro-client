import { AlertCircle, PackageSearch } from "lucide-react";

import { PackageCard } from "@/components/packages/package-card";
import { PackageFilters, type PackageQuery } from "@/components/packages/package-filters";
import { PackagePagination } from "@/components/packages/package-pagination";
import { serverApiFetch } from "@/lib/api-server";
import type { CateringPackage } from "@/lib/catering-types";

function first(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

// Search, filter, sort, pagination sob backend query diye hoy.
// /packages ar /dashboard/customer/packages duijaygay ei component-i use hoy.
export async function PackagesExplore({
  searchParams,
  basePath,
}: {
  searchParams: Record<string, string | string[] | undefined>;
  basePath: string;
}) {
  const query: PackageQuery = {
    search: first(searchParams.search),
    category: first(searchParams.category),
    minPrice: first(searchParams.minPrice),
    maxPrice: first(searchParams.maxPrice),
    sort: first(searchParams.sort),
    page: first(searchParams.page),
  };

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value) params.set(key, value);
  }

  let packages: CateringPackage[] = [];
  let meta = { total: 0, page: 1, limit: 9, totalPages: 1 };
  let categories: string[] = [];
  let errorMessage = "";

  try {
    const [listResponse, categoriesResponse] = await Promise.all([
      serverApiFetch<CateringPackage[]>(`/packages?${params.toString()}`, { auth: false }),
      serverApiFetch<string[]>("/packages/categories", { auth: false }),
    ]);
    packages = listResponse.data;
    meta = listResponse.meta ?? meta;
    categories = categoriesResponse.data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load packages.";
  }

  return (
    <div className="space-y-5">
      <PackageFilters query={query} categories={categories} basePath={basePath} />

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : packages.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <PackageSearch className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No packages found</p>
          <p className="text-xs text-stone-400">
            Try a different search or clear the filters.
          </p>
        </div>
      ) : (
        <>
          <p className="text-sm text-stone-500">
            {meta.total} package{meta.total === 1 ? "" : "s"} available
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard key={pkg._id} pkg={pkg} />
            ))}
          </div>
          <PackagePagination meta={meta} query={query} basePath={basePath} />
        </>
      )}
    </div>
  );
}
