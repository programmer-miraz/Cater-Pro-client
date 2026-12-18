import Link from "next/link";

import type { PackageQuery } from "@/components/packages/package-filters";

function buildHref(basePath: string, query: PackageQuery, page: number) {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries({ ...query, page: String(page) })) {
    if (value) params.set(key, value);
  }

  return `${basePath}?${params.toString()}`;
}

export function PackagePagination({
  meta,
  query,
  basePath,
}: {
  meta: { page: number; totalPages: number; total: number };
  query: PackageQuery;
  basePath: string;
}) {
  if (meta.totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-stone-500">
        Page {meta.page} of {meta.totalPages} · {meta.total} packages
      </p>
      <div className="flex items-center gap-2">
        {meta.page > 1 ? (
          <Link
            href={buildHref(basePath, query, meta.page - 1)}
            className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
          >
            Previous
          </Link>
        ) : (
          <span className="cursor-not-allowed rounded-lg border border-stone-100 bg-stone-50 px-3 py-1.5 text-sm text-stone-300">
            Previous
          </span>
        )}
        {meta.page < meta.totalPages ? (
          <Link
            href={buildHref(basePath, query, meta.page + 1)}
            className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 transition hover:bg-stone-50"
          >
            Next
          </Link>
        ) : (
          <span className="cursor-not-allowed rounded-lg border border-stone-100 bg-stone-50 px-3 py-1.5 text-sm text-stone-300">
            Next
          </span>
        )}
      </div>
    </div>
  );
}
