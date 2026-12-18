"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { apiFetch } from "@/lib/api";

type ActionKey = "approve" | "reject" | "visibility" | "delete";

type PendingAction = {
  key: ActionKey;
  title: string;
  description: string;
  confirmLabel: string;
  destructive: boolean;
  request: () => Promise<void>;
};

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
  const [pending, setPending] = useState<PendingAction | null>(null);
  const [busy, setBusy] = useState<ActionKey | null>(null);

  async function perform(key: ActionKey, request: () => Promise<void>) {
    setBusy(key);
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

  const requestApproval = (approval: "approved" | "rejected") => async () => {
    await apiFetch(`/admin/packages/${packageId}/approval`, {
      method: "PATCH",
      body: { approval },
    });
  };

  // Hide/Show less sensitive - confirm chara direct।
  const toggleVisibility = () =>
    perform("visibility", async () => {
      await apiFetch(`/admin/packages/${packageId}/visibility`, {
        method: "PATCH",
        body: { visible: !visible },
      });
    });

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {approvalStatus !== "approved" && (
          <button
            type="button"
            disabled={busy !== null}
            onClick={() =>
              setPending({
                key: "approve",
                title: "Approve this package?",
                description: "It will appear in public browsing.",
                confirmLabel: "Approve",
                destructive: false,
                request: requestApproval("approved"),
              })
            }
            className="cursor-pointer rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy === "approve" ? "Approving..." : "Approve"}
          </button>
        )}

        {approvalStatus !== "rejected" && (
          <button
            type="button"
            disabled={busy !== null}
            onClick={() =>
              setPending({
                key: "reject",
                title: "Reject this package?",
                description: "Customers will no longer see it in public browsing.",
                confirmLabel: "Reject",
                destructive: true,
                request: requestApproval("rejected"),
              })
            }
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
          onClick={() =>
            setPending({
              key: "delete",
              title: "Delete this package?",
              description:
                "If it has bookings it will be archived (hidden) instead so booking history stays intact.",
              confirmLabel: "Delete package",
              destructive: true,
              request: async () => {
                const response = await apiFetch<{ archived: boolean }>(
                  `/admin/packages/${packageId}`,
                  { method: "DELETE" }
                );
                if (response.data.archived) {
                  toast.info("Package archived because it has bookings.");
                }
                router.push("/dashboard/admin/packages");
              },
            })
          }
          className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy === "delete" ? "Deleting..." : "Delete"}
        </button>
      </div>

      <ConfirmDialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open) setPending(null);
        }}
        title={pending?.title ?? ""}
        description={pending?.description ?? ""}
        confirmLabel={pending?.confirmLabel}
        destructive={pending?.destructive}
        onConfirm={async () => {
          if (pending) await perform(pending.key, pending.request);
        }}
      />
    </>
  );
}
