import { PackageGridSkeleton } from "@/components/packages/package-grid-skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 space-y-2" aria-hidden="true">
        <div className="h-3 w-40 animate-pulse rounded bg-stone-100" />
        <div className="h-8 w-72 animate-pulse rounded bg-stone-100" />
      </div>
      <PackageGridSkeleton />
    </div>
  );
}
