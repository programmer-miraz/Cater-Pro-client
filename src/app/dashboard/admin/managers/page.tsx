import { AlertCircle, ChefHat, Search } from "lucide-react";

import { AdminUserCard } from "@/components/admin/admin-user-card";
import { serverApiFetch } from "@/lib/api-server";
import type { AdminUser } from "@/lib/catering-types";

export const instant = false;

export default async function AdminManagersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const search = typeof resolved.search === "string" ? resolved.search : "";

  let managers: AdminUser[] = [];
  let errorMessage = "";

  try {
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    managers = (await serverApiFetch<AdminUser[]>(`/admin/managers${query}`)).data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load managers.";
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Manage Managers</h2>
        <p className="text-sm text-stone-500">
          All catering managers. Manager role is assigned from the customers list.
        </p>
      </div>

      <form method="get" className="flex gap-2">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400" aria-hidden="true" />
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Search by name or email..."
            className="h-10 w-full rounded-lg border border-stone-200 bg-white pr-3 pl-9 text-sm outline-none focus:border-emerald-700"
          />
        </div>
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-lg bg-emerald-900 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800"
        >
          Search
        </button>
      </form>

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : managers.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <ChefHat className="size-8 text-stone-300" aria-hidden="true" />
          <p className="text-sm font-medium text-stone-700">No managers found</p>
          <p className="text-xs text-stone-400">
            {search ? "No manager matches this search." : "Promote a customer to manager from Manage Customers."}
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {managers.map((manager) => (
            <AdminUserCard key={manager.id} user={manager} />
          ))}
        </ul>
      )}
    </div>
  );
}
