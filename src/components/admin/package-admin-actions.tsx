"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { apiFetch } from "@/lib/api";

type ActionKey = "approve" | "reject" | "visibility" | "delete";

// Result toast-er type o message dutoi bole dey।
type ActionResult = { message: string; type?: "success" | "info" };

type PendingAction = {
  key: ActionKey;
  title: string;
  description: string;
  confirmLabel: string;
  destructive: boolean;
  request: () => Promise<ActionResult>;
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

  async function perform(action: PendingAction) {
    setBusy(action.key);

    // Delete-e loading toast nei - sudhu sesh-e success/error toast।
    const loadingToastId =
      action.key === "delete" ? null : toast.loading("Updating package...");

    try {
      const result = await action.request();
      const showToast = result.type === "info" ? toast.info : toast.success;
      showToast(result.message, loadingToastId ? { id: loadingToastId } : undefined);
      router.refresh();
    } catch (caught) {
      toast.error(
        caught instanceof Error ? caught.message : "Could not update the package.",
        loadingToastId ? { id: loadingToastId } : undefined
      );
    } finally {
      setBusy(null);
    }
  }

  const requestApproval = (approval: "approved" | "rejected") => async () => {
    await apiFetch(`/admin/packages/${packageId}/approval`, {
      method: "PATCH",
      body: { approval },
    });
    return { message: approval === "approved" ? "Package approved" : "Package rejected" };
  };

  // Hide/Show less sensitive - confirm chara direct।
  const toggleVisibility = () =>
    void perform({
      key: "visibility",
      title: "",
      description: "",
      confirmLabel: "",
      destructive: false,
      request: async () => {
        await apiFetch(`/admin/packages/${packageId}/visibility`, {
          method: "PATCH",
          body: { visible: !visible },
        });
        return {
          message: visible ? "Package hidden from the platform" : "Package is public again",
        };
      },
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
                // List page-e ferot jai, tarpor result toast।
                router.push("/dashboard/admin/packages");

                // Bookings thakle delete noy archive hoy - seta info toast।
                return response.data.archived
                  ? { message: "Package archived because it has bookings", type: "info" as const }
                  : { message: "Package deleted successfully" };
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
          if (pending) await perform(pending);
        }}
      />
    </>
  );
}
