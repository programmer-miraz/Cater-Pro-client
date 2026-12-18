import Link from "next/link";

export type PackageQuery = {
  search?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
  page?: string;
};

const fieldClass =
  "h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm font-normal text-stone-800 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15";

// Plain HTML GET form - submit korle URL query change hoy,
// ar server notun data fetch kore. Kono useEffect lagbe na.
export function PackageFilters({
  query,
  categories,
  basePath,
}: {
  query: PackageQuery;
  categories: string[];
  basePath: string;
}) {
  return (
    <form
      method="get"
      action={basePath}
      className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
    >
      {/* Mobile: 1 column, tablet: 2 columns, desktop: 12-column grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600 sm:col-span-2 lg:col-span-4">
          Search
          <input
            type="search"
            name="search"
            defaultValue={query.search ?? ""}
            placeholder="Search by package name..."
            className={fieldClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600 lg:col-span-3">
          Category
          <select name="category" defaultValue={query.category ?? ""} className={fieldClass}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-2 sm:col-span-2 lg:col-span-3">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600">
            Min ৳
            <input
              type="number"
              name="minPrice"
              min={0}
              defaultValue={query.minPrice ?? ""}
              placeholder="0"
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600">
            Max ৳
            <input
              type="number"
              name="maxPrice"
              min={0}
              defaultValue={query.maxPrice ?? ""}
              placeholder="Any"
              className={fieldClass}
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600 lg:col-span-2">
          Sort by
          <select name="sort" defaultValue={query.sort ?? "newest"} className={fieldClass}>
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </label>
      </div>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <button
          type="submit"
          className="h-10 w-full cursor-pointer rounded-lg bg-emerald-900 px-6 text-sm font-semibold text-white transition hover:bg-emerald-800 sm:w-auto"
        >
          Apply Filters
        </button>
        <Link
          href={basePath}
          className="flex h-10 w-full items-center justify-center rounded-lg border border-stone-200 px-6 text-sm font-medium text-stone-600 transition hover:bg-stone-50 sm:w-auto"
        >
          Clear
        </Link>
      </div>
    </form>
  );
}
