import Link from "next/link";

export type PackageQuery = {
  search?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
  page?: string;
};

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
      className="grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-6"
    >
      <label className="flex flex-col gap-1 text-xs font-medium text-stone-600 lg:col-span-2">
        Search
        <input
          type="search"
          name="search"
          defaultValue={query.search ?? ""}
          placeholder="Search by package name..."
          className="h-9 rounded-lg border border-stone-200 bg-white px-3 text-sm font-normal text-stone-800 outline-none focus:border-emerald-700"
        />
      </label>

      <label className="flex flex-col gap-1 text-xs font-medium text-stone-600">
        Category
        <select
          name="category"
          defaultValue={query.category ?? ""}
          className="h-9 rounded-lg border border-stone-200 bg-white px-2 text-sm font-normal text-stone-800 outline-none focus:border-emerald-700"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <div className="flex gap-2">
        <label className="flex w-1/2 flex-col gap-1 text-xs font-medium text-stone-600">
          Min ৳
          <input
            type="number"
            name="minPrice"
            min={0}
            defaultValue={query.minPrice ?? ""}
            placeholder="0"
            className="h-9 rounded-lg border border-stone-200 bg-white px-2 text-sm font-normal text-stone-800 outline-none focus:border-emerald-700"
          />
        </label>
        <label className="flex w-1/2 flex-col gap-1 text-xs font-medium text-stone-600">
          Max ৳
          <input
            type="number"
            name="maxPrice"
            min={0}
            defaultValue={query.maxPrice ?? ""}
            placeholder="Any"
            className="h-9 rounded-lg border border-stone-200 bg-white px-2 text-sm font-normal text-stone-800 outline-none focus:border-emerald-700"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1 text-xs font-medium text-stone-600">
        Sort by
        <select
          name="sort"
          defaultValue={query.sort ?? "newest"}
          className="h-9 rounded-lg border border-stone-200 bg-white px-2 text-sm font-normal text-stone-800 outline-none focus:border-emerald-700"
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </label>

      <div className="flex items-end gap-2">
        <button
          type="submit"
          className="h-9 flex-1 cursor-pointer rounded-lg bg-emerald-900 px-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          Apply
        </button>
        <Link
          href={basePath}
          className="flex h-9 items-center rounded-lg border border-stone-200 px-3 text-sm font-medium text-stone-600 transition hover:bg-stone-50"
        >
          Clear
        </Link>
      </div>
    </form>
  );
}
