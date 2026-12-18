// Data load howar somoy dekhanor jonno skeleton (blank page noy).
export function PackageGridSkeleton() {
  return (
    <div className="space-y-5" aria-hidden="true">
      <div className="h-[104px] animate-pulse rounded-2xl border border-stone-200 bg-white" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <div key={index} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <div className="aspect-[16/10] animate-pulse bg-stone-100" />
            <div className="space-y-2 p-4">
              <div className="h-4 w-2/3 animate-pulse rounded bg-stone-100" />
              <div className="h-3 w-full animate-pulse rounded bg-stone-100" />
              <div className="h-3 w-4/5 animate-pulse rounded bg-stone-100" />
              <div className="flex justify-between pt-2">
                <div className="h-4 w-24 animate-pulse rounded bg-stone-100" />
                <div className="h-7 w-24 animate-pulse rounded-full bg-stone-100" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BookingListSkeleton() {
  return (
    <div className="space-y-3" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <div key={index} className="h-24 animate-pulse rounded-2xl border border-stone-200 bg-white" />
      ))}
    </div>
  );
}

export function StatsSkeleton() {
  return (
    <div className="space-y-6" aria-hidden="true">
      <div className="h-8 w-52 animate-pulse rounded bg-stone-100" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="h-32 animate-pulse rounded-2xl border border-stone-200 bg-white" />
        ))}
      </div>
      <div className="h-64 animate-pulse rounded-2xl border border-stone-200 bg-white" />
    </div>
  );
}
