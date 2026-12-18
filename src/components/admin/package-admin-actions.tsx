"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { apiFetch } from "@/lib/api";

type BusyAction = "approve" | "reject" | "visibility" | "delete" | null;

// Admin package actions: approval, visibility, delete।
export function PackageAdminActions({
  packageId,
  approvalStatus,
  visible,
}: {
  packageId: string;
  approvalStatus: "pending" | "approved" | "rejected";
  visible: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<BusyAction>(null);

  async function run(action: BusyAction, confirmText: string, request: () => Promise<void>) {
    const confirmed = window.confirm(confirmText);
    if (!confirmed) return;

    setBusy(action);
    const toastId = toast.loading("Updating package...");

    try {
      await request();
      toast.success("Package updated", { id: toastId });
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not update the package.", {
        id: toastId,
      });
    } finally {
      setBusy(null);
    }
  }

  const approve = () =>
    run("approve", "Approve this package? It will appear in public browsing.", async () => {
      await apiFetch(`/admin/packages/${packageId}/approval`, {
        method: "PATCH",
        body: { approval: "approved" },
      });
    });

  const reject = () =>
    run("reject", "Reject this package? Customers will no longer see it.", async () => {
      await apiFetch(`/admin/packages/${packageId}/approval`, {
        method: "PATCH",
        body: { approval: "rejected" },
      });
    });

  const toggleVisibility = () =>
    run(
      "visibility",
      visible ? "Hide this package from the platform?" : "Show this package again?",
      async () => {
        await apiFetch(`/admin/packages/${packageId}/visibility`, {
          method: "PATCH",
          body: { visible: !visible },
        });
      }
    );

  const remove = () =>
    run(
      "delete",
      "Delete this package? If it has bookings it will be archived instead.",
      async () => {
        const response = await apiFetch<{ archived: boolean }>(`/admin/packages/${packageId}`, {
          method: "DELETE",
        });
        if (response.data.archived) toast.info("Package archived because it has bookings.");
        router.push("/dashboard/admin/packages");
      }
    );

  return (
    <div className="flex flex-wrap gap-2">
      {approvalStatus !== "approved" && (
        <button
          type="button"
          disabled={busy !== null}
          onClick={approve}
          className="cursor-pointer rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy === "approve" ? "Approving..." : "Approve"}
        </button>
      )}
      {approvalStatus !== "rejected" && (
        <button
          type="button"
          disabled={busy !== null}
          onClick={reject}
          className="cursor-pointer rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy === "reject" ? "Rejecting..." : "Reject"}
        </button>
      )}
      <button
        type="button"
        disabled={busy !== null}
        onClick={toggleVisibility}
        className="cursor-pointer rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy === "visibility" ? "Updating..." : visible ? "Hide" : "Show"}
      </button>
      <button
        type="button"
        disabled={busy !== null}
        onClick={remove}
        className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy === "delete" ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}
