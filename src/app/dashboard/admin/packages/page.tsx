import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Package, Users, UtensilsCrossed } from "lucide-react";

import { ApprovalBadge } from "@/components/common/approval-badge";
import { serverApiFetch } from "@/lib/api-server";
import type { CateringPackage } from "@/lib/catering-types";

export const instant = false;

type ApprovalCounts = { all: number; pending: number; approved: number; rejected: number };

const approvalTabs = [
  { value: "", label: "All", countKey: "all" },
  { value: "pending", label: "Pending", countKey: "pending" },
  { value: "approved", label: "Approved", countKey: "approved" },
  { value: "rejected", label: "Rejected", countKey: "rejected" },
] as const;

function first(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

export default async function AdminPackagesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const search = first(resolved.search) ?? "";
  const approval = first(resolved.approval) ?? "";
  const category = first(resolved.category) ?? "";
  const sort = first(resolved.sort) ?? "newest";
  const page = first(resolved.page) ?? "1";

  const params = new URLSearchParams({ page, limit: "9", sort });
  if (search) params.set("search", search);
  if (approval) params.set("approval", approval);
  if (category) params.set("category", category);

  let packages: CateringPackage[] = [];
  let meta = { total: 0, page: 1, totalPages: 1 };
  let counts: ApprovalCounts = { all: 0, pending: 0, approved: 0, rejected: 0 };
  let categories: string[] = [];
  let errorMessage = "";

  try {
    const [listResponse, categoriesResponse] = await Promise.all([
      serverApiFetch<CateringPackage[]>(`/admin/packages?${params.toString()}`),
      serverApiFetch<string[]>("/packages/categories", { auth: false }),
    ]);
    packages = listResponse.data;
    meta = listResponse.meta ?? meta;
    counts = (listResponse.meta as { counts?: ApprovalCounts } | undefined)?.counts ?? counts;
    categories = categoriesResponse.data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load packages.";
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Manage Packages</h2>
        <p className="text-sm text-stone-500">
          Review packages from all catering managers and control what is public.
        </p>
      </div>

      {/* Search + filters */}
      <form method="get" className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600 sm:col-span-2">
            Search
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search by package name..."
              className="h-10 rounded-lg border border-stone-200 bg-white px-3 text-sm font-normal outline-none focus:border-emerald-700"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600">
            Category
            <select
              name="category"
              defaultValue={category}
              className="h-10 rounded-lg border border-stone-200 bg-white px-2 text-sm font-normal outline-none focus:border-emerald-700"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600">
            Sort by
            <select
              name="sort"
              defaultValue={sort}
              className="h-10 rounded-lg border border-stone-200 bg-white px-2 text-sm font-normal outline-none focus:border-emerald-700"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </label>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="submit"
            className="h-9 cursor-pointer rounded-lg bg-emerald-900 px-5 text-xs font-semibold text-white transition hover:bg-emerald-800"
          >
            Apply
          </button>
          <Link
            href="/dashboard/admin/packages"
            className="flex h-9 items-center rounded-lg border border-stone-200 px-4 text-xs font-medium text-stone-600 transition hover:bg-stone-50"
          >
            Clear
          </Link>
        </div>
      </form>

      {/* Approval filter tabs with counts */}
      <div className="flex flex-wrap gap-1.5">
        {approvalTabs.map((tab) => {
          const query = new URLSearchParams();
          if (tab.value) query.set("approval", tab.value);
          if (search) query.set("search", search);
          if (category) query.set("category", category);

          return (
            <Link
              key={tab.value}
              href={`?${query.toString()}`}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                approval === tab.value
                  ? "bg-emerald-900 text-white"
                  : "border border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
              }`}
            >
              {tab.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  approval === tab.value ? "bg-white/20 text-white" : "bg-stone-100 text-stone-500"
                }`}
              >
                {counts[tab.countKey]}
              </span>
            </Link>
          );
        })}
        <span className="ml-auto self-center text-xs text-stone-400">{meta.total} packages</span>
      </div>

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : packages.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <Package className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No packages found</p>
          <p className="text-xs text-stone-400">Try different filters or clear the search.</p>
        </div>
      ) : (
        // Ek-ek kore nicher dike - horizontal rows।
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
                </div>

                {/* Majhe info */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="text-[11px] font-medium text-stone-400">{pkg.category}</p>
                    <ApprovalBadge status={pkg.approvalStatus} />
                    {pkg.visible === false && (
                      <span className="rounded-full bg-stone-800 px-2.5 py-1 text-[10px] font-semibold text-white uppercase">
                        Hidden
                      </span>
                    )}
                  </div>
                  <h3 className="line-clamp-1 text-sm font-semibold text-stone-900">{pkg.name}</h3>
                  <p className="truncate text-xs text-stone-500">
                    by {pkg.manager?.name ?? "Unknown manager"}
                    {pkg.manager?.email ? ` · ${pkg.manager.email}` : ""}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-semibold text-emerald-900">
                      ৳{pkg.pricePerPerson.toLocaleString()}
                      <span className="text-[10px] font-normal text-stone-400"> /person</span>
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-stone-400">
                      <Users className="size-3" aria-hidden="true" />
                      Min {pkg.minGuests} guests
                    </span>
                    <span className="text-[11px] text-stone-400">
                      {pkg.createdAt ? new Date(pkg.createdAt).toLocaleDateString() : ""}
                    </span>
                  </div>
                </div>

                {/* Danpashe manage link */}
                <Link
                  href={`/dashboard/admin/packages/${pkg._id}`}
                  className="shrink-0 rounded-lg border border-stone-200 px-4 py-2 text-center text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
                >
                  Inspect &amp; Manage
                </Link>
              </article>
            </li>
          ))}
        </ul>
      )}

      {!errorMessage && meta.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-stone-500">
          <span>
            Page {meta.page} of {meta.totalPages}
          </span>
          <div className="flex gap-2">
            {meta.page > 1 && (
              <Link
                href={`?${new URLSearchParams({ ...(search ? { search } : {}), ...(approval ? { approval } : {}), ...(category ? { category } : {}), sort, page: String(meta.page - 1) })}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium hover:bg-stone-50"
              >
                Previous
              </Link>
            )}
            {meta.page < meta.totalPages && (
              <Link
                href={`?${new URLSearchParams({ ...(search ? { search } : {}), ...(approval ? { approval } : {}), ...(category ? { category } : {}), sort, page: String(meta.page + 1) })}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium hover:bg-stone-50"
              >
                Next
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
