"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { apiFetch } from "@/lib/api";

// Important action - tai confirm dialog dekhiye tarpor delete kore.
export function DeletePackageButton({ packageId }: { packageId: string }) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    setIsDeleting(true);

    try {
      const response = await apiFetch<{ deleted: boolean; archived: boolean }>(
        `/manager/packages/${packageId}`,
        { method: "DELETE" }
      );

      if (response.data.archived) {
        toast.success("Package archived because it has bookings.");
      } else {
        toast.success("Package deleted successfully");
      }

      router.push("/dashboard/manager/packages");
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not delete the package.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setConfirmOpen(true)}
        disabled={isDeleting}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Trash2 className="size-3.5" aria-hidden="true" />
        {isDeleting ? "Deleting..." : "Delete"}
      </button>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete this package?"
        description="If the package already has bookings it will be archived (hidden) instead so booking history stays intact."
        confirmLabel="Delete package"
        destructive
        onConfirm={handleDelete}
      />
    </>
  );
}
