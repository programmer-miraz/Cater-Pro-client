"use client";

import { useRef, useState } from "react";
import { Camera, Loader2 } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { uploadToImageBB, validateImageFile } from "@/lib/imgbb";

function getInitials(name: string | null | undefined) {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

// Avatar-e click korle file picker khule, image upload hoye profile-e set hobe.
export function AvatarUploader({
  imageUrl,
  name,
  onUploaded,
  label = "Change profile image",
  hint = "Click the photo to change it",
}: {
  imageUrl: string;
  name: string;
  onUploaded: (url: string) => Promise<void> | void;
  label?: string;
  hint?: string;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Ek-i file abar select korleo onChange fire hobe.
    event.target.value = "";
    if (!file) return;

    const fileError = validateImageFile(file);
    if (fileError) {
      setError(fileError);
      return;
    }

    setError("");
    setIsUploading(true);

    try {
      const url = await uploadToImageBB(file);
      await onUploaded(url);
    } catch (caught) {
      // ImageBB down hole ba key invalid hole o baki kaj chaliye jabe।
      const reason = caught instanceof Error ? caught.message : "";
      setError(
        `Image upload failed - ImageBB may be down right now. Please try again later.${reason ? ` (${reason})` : ""}`
      );
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        aria-label={label}
        className="group relative cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:cursor-not-allowed"
      >
        <Avatar className="size-20 ring-2 ring-white">
          <AvatarImage src={imageUrl || undefined} alt={name || "User"} />
          <AvatarFallback className="bg-emerald-100 text-lg font-semibold text-emerald-900">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>

        {/* Hover korle camera icon dekhay */}
        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 text-white  transition opacity-100 group-focus-visible:opacity-100">
          {isUploading ? (
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          ) : (
            <Camera className="size-5" aria-hidden="true" />
          )}
        </span>
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <p className="text-[11px] text-stone-400">
        {isUploading ? "Uploading..." : hint}
      </p>
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
