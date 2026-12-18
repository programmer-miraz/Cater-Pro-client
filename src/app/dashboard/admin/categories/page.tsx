import { AlertCircle } from "lucide-react";

import { CategoryManager } from "@/components/admin/category-manager";
import { serverApiFetch } from "@/lib/api-server";
import type { AdminCategory } from "@/lib/catering-types";

export const instant = false;

export default async function AdminCategoriesPage() {
  let categories: AdminCategory[] = [];
  let errorMessage = "";

  try {
    categories = (await serverApiFetch<AdminCategory[]>("/admin/categories")).data;
  } catch (caught) {
    errorMessage = caught instanceof Error ? caught.message : "Could not load categories.";
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Manage Categories</h2>
        <p className="text-sm text-stone-500">
          Catering categories used by packages. Deleting a category in use is blocked.
        </p>
      </div>

      {errorMessage ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {errorMessage}
        </div>
      ) : (
        <CategoryManager categories={categories} />
      )}
    </div>
  );
}
