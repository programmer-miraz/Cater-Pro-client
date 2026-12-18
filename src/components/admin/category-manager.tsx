"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { apiFetch } from "@/lib/api";
import type { AdminCategory } from "@/lib/catering-types";

const fieldClass =
  "h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15";

// Category create / edit / delete - sob API call backend-e validate hoy।
export function CategoryManager({ categories }: { categories: AdminCategory[] }) {
  const router = useRouter();

  // Create form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [nameError, setNameError] = useState("");

  // Edit state (ekta row ek shomoy)
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const [isBusy, setIsBusy] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<AdminCategory | null>(null);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isBusy) return;

    if (!name.trim()) {
      setNameError("Category name is required.");
      return;
    }
    setNameError("");
    setIsBusy(true);
    const toastId = toast.loading("Creating category...");

    try {
      await apiFetch("/admin/categories", {
        method: "POST",
        body: {
          name: name.trim(),
          description: description.trim() || undefined,
          image: image.trim() || undefined,
        },
      });
      toast.success("Category created", { id: toastId });
      setName("");
      setDescription("");
      setImage("");
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not create the category.", {
        id: toastId,
      });
    } finally {
      setIsBusy(false);
    }
  }

  function startEdit(category: AdminCategory) {
    setEditId(category.id);
    setEditName(category.name);
    setEditDescription(category.description ?? "");
  }

  async function handleUpdate(categoryId: string) {
    if (!editName.trim()) {
      toast.error("Category name is required.");
      return;
    }
    setIsBusy(true);
    const toastId = toast.loading("Updating category...");

    try {
      await apiFetch(`/admin/categories/${categoryId}`, {
        method: "PATCH",
        body: { name: editName.trim(), description: editDescription.trim() || undefined },
      });
      toast.success("Category updated", { id: toastId });
      setEditId(null);
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not update the category.", {
        id: toastId,
      });
    } finally {
      setIsBusy(false);
    }
  }

  async function handleDelete(category: AdminCategory) {
    setIsBusy(true);
    const toastId = toast.loading("Deleting category...");

    try {
      await apiFetch(`/admin/categories/${category.id}`, { method: "DELETE" });
      toast.success("Category deleted", { id: toastId });
      router.refresh();
    } catch (caught) {
      toast.error(caught instanceof Error ? caught.message : "Could not delete the category.", {
        id: toastId,
      });
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <div className="space-y-5">
      {/* Create form */}
      <form onSubmit={handleCreate} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-semibold text-stone-900">Add New Category</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600">
            Name *
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Wedding Catering"
              aria-invalid={Boolean(nameError)}
              className={fieldClass}
            />
            {nameError && <span className="text-xs font-normal text-red-600">{nameError}</span>}
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600">
            Description
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description"
              className={fieldClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-stone-600">
            Image URL
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
              className={fieldClass}
            />
          </label>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={isBusy}
              className="h-10 w-full cursor-pointer rounded-lg bg-emerald-900 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isBusy ? "Saving..." : "Create Category"}
            </button>
          </div>
        </div>
      </form>

      {/* Category list */}
      {categories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-500">
          No categories yet. Create your first category above.
        </div>
      ) : (
        <ul className="space-y-2">
          {categories.map((category) => (
            <li
              key={category.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
            >
              {editId === category.id ? (
                <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className={`${fieldClass} sm:max-w-56`}
                    aria-label="Category name"
                  />
                  <input
                    type="text"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Description"
                    className={`${fieldClass} sm:max-w-72`}
                    aria-label="Category description"
                  />
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleUpdate(category.id)}
                      aria-label="Save category"
                      className="cursor-pointer rounded-lg bg-emerald-900 p-2 text-white transition hover:bg-emerald-800 disabled:opacity-60"
                    >
                      <Check className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditId(null)}
                      aria-label="Cancel edit"
                      className="cursor-pointer rounded-lg border border-stone-200 p-2 text-stone-600 transition hover:bg-stone-50"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-stone-900">{category.name}</p>
                    <p className="truncate text-xs text-stone-500">
                      {category.description || "No description"} · {category.packageCount} package
                      {category.packageCount === 1 ? "" : "s"}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(category)}
                      aria-label={`Edit ${category.name}`}
                      className="cursor-pointer rounded-lg border border-stone-200 p-2 text-stone-600 transition hover:bg-stone-50"
                    >
                      <Pencil className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => setPendingDelete(category)}
                      aria-label={`Delete ${category.name}`}
                      className="cursor-pointer rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 transition hover:bg-red-100 disabled:opacity-60"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
        title="Delete category?"
        description={
          pendingDelete
            ? pendingDelete.packageCount > 0
              ? `"${pendingDelete.name}" is used by ${pendingDelete.packageCount} package(s). The server will refuse the delete - reassign them first.`
              : `Delete "${pendingDelete.name}"? This cannot be undone.`
            : ""
        }
        confirmLabel="Delete category"
        destructive
        onConfirm={async () => {
          if (pendingDelete) await handleDelete(pendingDelete);
        }}
      />
    </div>
  );
}
