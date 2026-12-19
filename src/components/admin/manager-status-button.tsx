"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { apiFetch } from "@/lib/api";

// Manager account activate/deactivate - backend-e role/self check ache।
export function ManagerStatusButton({
  userId,
  disabled,
  name,
}: {
  userId: string;
  disabled: boolean;
  name: string;
}) {
  const router = useRouter();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  async function handleToggle() {
    setIsBusy(true);
    const action = disabled ? "Activate" : "Deactivate";
    const toastId = toast.loading(`${action === "Activate" ? "Activating" : "Deactivating"} account...`);

    try {
      await apiFetch(`/admin/users/${userId}/status`, {
        method: "PATCH",
        body: { disabled: !disabled },
      });
      toast.success(`Account ${disabled ? "activated" : "deactivated"}`, { id: toastId });
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not update account status.", {
        id: toastId,
      });
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        disabled={isBusy}
        onClick={() => setConfirmOpen(true)}
        className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
          disabled
            ? "bg-emerald-900 text-white hover:bg-emerald-800"
            : "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
        }`}
      >
        {isBusy ? "Updating..." : disabled ? "Activate Account" : "Deactivate Account"}
      </button>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={disabled ? "Activate Manager's account?" : "Deactivate Manager's account?"}
        description={
          disabled
            ? `${name} will be able to use the platform again.`
            : `${name} will be signed out of access immediately until reactivated.`
        }
        confirmLabel={disabled ? "Activate" : "Deactivate"}
        destructive={!disabled}
        onConfirm={handleToggle}
      />
    </>
  );
}
