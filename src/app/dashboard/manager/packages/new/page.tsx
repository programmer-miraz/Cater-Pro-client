import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PackageForm } from "@/components/manager/package-form";
import { serverApiFetch } from "@/lib/api-server";

export const instant = false;

export default async function NewPackagePage() {
  // Category suggestions er jonno existing categories (public API).
  let categories: string[] = [];
  try {
    categories = (await serverApiFetch<string[]>("/packages/categories", { auth: false })).data;
  } catch {
    categories = [];
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link
        href="/dashboard/manager/packages"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-500 hover:text-emerald-800"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to My Packages
      </Link>

      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Create New Package</h2>
        <p className="text-sm text-stone-500">
          Package info ar included menu items din - customer-ra egulo dekhe booking korbe.
        </p>
      </div>

      <PackageForm categories={categories} />
    </div>
  );
}
