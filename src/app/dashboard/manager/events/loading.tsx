import { BookingListSkeleton } from "@/components/packages/package-grid-skeleton";

export default function Loading() {
  return (
    <div className="space-y-5">
      <div className="h-8 w-48 animate-pulse rounded bg-stone-100" aria-hidden="true" />
      <BookingListSkeleton />
    </div>
  );
}
