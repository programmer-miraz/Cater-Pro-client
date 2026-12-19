"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { ImageUploader } from "@/components/common/image-uploader";
import { apiFetch, ApiClientError } from "@/lib/api";
import type { CateringPackage } from "@/lib/catering-types";

const foodCategories = ["Main Course", "Appetizer", "Dessert", "Beverage", "Other"];

const fieldClass =
  "h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15";

type MenuRow = {
  name: string;
  description: string;
  category: string;
  image: string;
};

type Errors = {
  name?: string;
  description?: string;
  category?: string;
  pricePerPerson?: string;
  minGuests?: string;
  menuItems?: string;
};

// Create ar edit duijaygay ei form-i use hoy।
export function PackageForm({
  pkg,
  categories,
  onSaved,
  apiBase = "/manager/packages",
}: {
  pkg?: CateringPackage;
  categories: string[];
  // Edit save hole caller (jemon dialog) ei callback pai।
  onSaved?: () => void;
  // Manager ar admin duijoner package API same shape - path tao same pattern।
  apiBase?: string;
}) {
  const router = useRouter();
  const isEdit = Boolean(pkg);

  const [name, setName] = useState(pkg?.name ?? "");
  const [description, setDescription] = useState(pkg?.description ?? "");
  const [category, setCategory] = useState(pkg?.category ?? "");
  const [image, setImage] = useState(pkg?.image ?? "");
  const [pricePerPerson, setPricePerPerson] = useState(pkg ? String(pkg.pricePerPerson) : "");
  const [minGuests, setMinGuests] = useState(pkg ? String(pkg.minGuests) : "");
  const [additionalInfo, setAdditionalInfo] = useState(pkg?.additionalInfo ?? "");
  const [menuItems, setMenuItems] = useState<MenuRow[]>(
    pkg?.menuItems?.length
      ? pkg.menuItems.map((item) => ({
          name: item.name,
          description: item.description ?? "",
          category: item.category ?? "",
          image: item.image ?? "",
        }))
      : [{ name: "", description: "", category: "", image: "" }]
  );

  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateMenuItem(index: number, field: keyof MenuRow, value: string) {
    setMenuItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    );
  }

  function addMenuItem() {
    setMenuItems((current) => [...current, { name: "", description: "", category: "", image: "" }]);
  }

  function removeMenuItem(index: number) {
    setMenuItems((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  function validate(): Errors {
    const next: Errors = {};

    if (!name.trim()) next.name = "Package name is required.";
    if (!description.trim()) next.description = "Description is required.";
    if (!category.trim()) next.category = "Catering category is required.";

    const price = Number(pricePerPerson);
    if (!Number.isFinite(price) || price <= 0) {
      next.pricePerPerson = "Price per person must be a positive number.";
    }

    const guests = Number(minGuests);
    if (!Number.isInteger(guests) || guests < 1) {
      next.minGuests = "Minimum guest count must be a positive whole number.";
    }

    if (menuItems.length === 0) {
      next.menuItems = "Add at least one menu item.";
    } else if (menuItems.some((item) => !item.name.trim())) {
      next.menuItems = "Every menu item needs a name.";
    }

    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    const payload = {
      name: name.trim(),
      description: description.trim(),
      category: category.trim(),
      image: image.trim() || undefined,
      pricePerPerson: Number(pricePerPerson),
      minGuests: Number(minGuests),
      additionalInfo: additionalInfo.trim() || undefined,
      menuItems: menuItems.map((item) => ({
        name: item.name.trim(),
        description: item.description.trim() || undefined,
        category: item.category || undefined,
        image: item.image.trim() || undefined,
      })),
    };

    try {
      if (isEdit && pkg) {
        await apiFetch(`${apiBase}/${pkg._id}`, { method: "PATCH", body: payload });
        toast.success("Package updated successfully");
        onSaved?.();
        router.refresh();
      } else {
        await apiFetch<CateringPackage>(apiBase, {
          method: "POST",
          body: payload,
        });
        toast.success("Package created successfully");
        // Details/manage page ar nei - tai list page-e ferot jai।
        router.push(
          apiBase.startsWith("/admin")
            ? "/dashboard/admin/packages"
            : "/dashboard/manager/packages"
        );
        router.refresh();
      }
    } catch (caught) {
      const message =
        caught instanceof ApiClientError ? caught.message : "Could not save the package.";
      setFormError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Package name *
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Royal Wedding Feast" aria-invalid={Boolean(errors.name)} className={fieldClass} />
          {errors.name && <span className="text-xs font-normal text-red-600">{errors.name}</span>}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Catering category *
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-invalid={Boolean(errors.category)}
            className={fieldClass}
          >
            <option value="">Select a category</option>
            {/* Purono package-er category list-e na thakle oo dekhabe */}
            {(category && !categories.includes(category)
              ? [category, ...categories]
              : categories
            ).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <span className="text-[11px] font-normal text-stone-400">
            Categories are created by the platform admin.
          </span>
          {errors.category && <span className="text-xs font-normal text-red-600">{errors.category}</span>}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700 sm:col-span-2">
          Description *
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            maxLength={2000}
            placeholder="Describe your cuisine, menu highlights and service style..."
            aria-invalid={Boolean(errors.description)}
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-normal outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
          />
          {errors.description && <span className="text-xs font-normal text-red-600">{errors.description}</span>}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Price per person (৳) *
          <input type="number" min={1} value={pricePerPerson} onChange={(e) => setPricePerPerson(e.target.value)} placeholder="e.g. 650" aria-invalid={Boolean(errors.pricePerPerson)} className={fieldClass} />
          {errors.pricePerPerson && <span className="text-xs font-normal text-red-600">{errors.pricePerPerson}</span>}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Minimum guests *
          <input type="number" min={1} value={minGuests} onChange={(e) => setMinGuests(e.target.value)} placeholder="e.g. 50" aria-invalid={Boolean(errors.minGuests)} className={fieldClass} />
          {errors.minGuests && <span className="text-xs font-normal text-red-600">{errors.minGuests}</span>}
        </label>

        <div className="sm:col-span-2">
          <p className="mb-1.5 text-sm font-medium text-stone-700">Package image</p>
          <ImageUploader
            imageUrl={image}
            onUploaded={(url) => setImage(url)}
            label="Upload package image"
            hint="Click to upload or change the package image"
            className="aspect-[4/3] w-full max-w-60"
          />
        </div>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700 sm:col-span-2">
          Additional information
          <textarea
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
            rows={2}
            maxLength={1000}
            placeholder="Anything extra: staff, setup, dessert counter..."
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-normal outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
          />
        </label>
      </div>

      {/* ---------- Menu items ---------- */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-stone-900">Included Menu Items *</h3>
          <button
            type="button"
            onClick={addMenuItem}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Add Item
          </button>
        </div>
        {errors.menuItems && <p className="mt-1 text-xs text-red-600">{errors.menuItems}</p>}

        <div className="mt-3 space-y-3">
          {menuItems.map((item, index) => (
            <div key={index} className="rounded-xl border border-stone-200 bg-stone-50/60 p-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-stone-500">Item {index + 1}</p>
                {menuItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMenuItem(index)}
                    aria-label={`Remove menu item ${index + 1}`}
                    className="cursor-pointer rounded-md p-1 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="mt-2 flex gap-2">
                {/* Menu item image - click kore ImageBB te upload hobe */}
                <ImageUploader
                  imageUrl={item.image}
                  onUploaded={(url) => updateMenuItem(index, "image", url)}
                  label="Item image"
                  hint=""
                  className="size-16 shrink-0"
                />
                <div className="grid flex-1 gap-2 sm:grid-cols-2">
                  <input type="text" value={item.name} onChange={(e) => updateMenuItem(index, "name", e.target.value)} placeholder="Item name *" className={fieldClass} />
                  <select value={item.category} onChange={(e) => updateMenuItem(index, "category", e.target.value)} className={fieldClass}>
                    <option value="">Food category</option>
                    {foodCategories.map((food) => (
                      <option key={food} value={food}>{food}</option>
                    ))}
                  </select>
                  <input type="text" value={item.description} onChange={(e) => updateMenuItem(index, "description", e.target.value)} placeholder="Short description" className="h-10 w-full rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 sm:col-span-2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {formError && (
        <p className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700" role="alert">
          <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="h-11 w-full cursor-pointer rounded-full bg-emerald-900 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
      >
        {isSubmitting ? "Saving..." : isEdit ? "Update Package" : "Create Package"}
      </button>
    </form>
  );
}
