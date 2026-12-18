import Image from "next/image";
import Link from "next/link";
import { Users, UtensilsCrossed } from "lucide-react";

import type { CateringPackage } from "@/lib/catering-types";

export function PackageCard({ pkg }: { pkg: CateringPackage }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
        {pkg.image ? (
          <Image
            src={pkg.image}
            alt={pkg.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-stone-300">
            <UtensilsCrossed className="size-10" aria-hidden="true" />
          </div>
        )}
        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 shadow-sm">
          {pkg.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-[15px] font-semibold text-stone-900">{pkg.name}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-stone-500">{pkg.description}</p>

        {pkg.businessName && (
          <p className="text-xs text-stone-400">by {pkg.businessName}</p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div>
            <p className="text-sm font-semibold text-emerald-900">
              ৳{pkg.pricePerPerson.toLocaleString()}
              <span className="text-xs font-normal text-stone-400"> /person</span>
            </p>
            <p className="flex items-center gap-1 text-[11px] text-stone-400">
              <Users className="size-3" aria-hidden="true" />
              Min {pkg.minGuests} guests
            </p>
          </div>
          <Link
            href={`/packages/${pkg._id}`}
            className="cursor-pointer rounded-full bg-emerald-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
