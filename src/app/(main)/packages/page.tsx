import { PackagesExplore } from "@/components/packages/packages-explore";

export const instant = false;

export const metadata = { title: "Catering Packages | CaterPro" };

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-emerald-800 uppercase">
          Catering Services
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">
          Browse Catering Packages
        </h1>
        <p className="mt-1 text-sm text-stone-500">
          Compare menus and pricing from verified catering partners.
        </p>
      </div>

      <PackagesExplore searchParams={resolved} basePath="/packages" />
    </div>
  );
}
