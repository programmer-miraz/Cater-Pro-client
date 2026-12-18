import { PackagesExplore } from "@/components/packages/packages-explore";

export const instant = false;

export default async function CustomerPackagesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Explore Packages</h2>
        <p className="text-sm text-stone-500">Find the perfect catering package for your event.</p>
      </div>

      <PackagesExplore searchParams={resolved} basePath="/dashboard/customer/packages" />
    </div>
  );
}
