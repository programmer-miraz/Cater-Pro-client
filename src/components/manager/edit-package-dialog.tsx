"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";

import { PackageForm } from "@/components/manager/package-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { CateringPackage } from "@/lib/catering-types";

// Edit button - click korle majhkhane dialog khule, oikhanei edit kora jay।
export function EditPackageDialog({
  pkg,
  categories,
  triggerLabel = "Edit",
}: {
  pkg: CateringPackage;
  categories: string[];
  triggerLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="cursor-pointer rounded-lg border-stone-200 text-stone-700 hover:bg-stone-50"
          />
        }
      >
        <Pencil className="size-3.5" aria-hidden="true" />
        {triggerLabel}
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto bg-[#FCFBF7] sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-emerald-900">Edit Package</DialogTitle>
          <DialogDescription>
            Update package information, pricing and menu items.
          </DialogDescription>
        </DialogHeader>

        {/* Save hole dialog nijei bondho hoy */}
        <PackageForm pkg={pkg} categories={categories} onSaved={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
