"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Upload } from "lucide-react";

import { uploadToImageBB, validateImageFile } from "@/lib/imgbb";

// General image uploader: click korle file picker, ImageBB te upload,
// upload shesh hole same jaygay uploaded image-ta dekhay.
export function ImageUploader({
  imageUrl,
  onUploaded,
  label = "Upload image",
  hint = "Click to upload or change the image",
  className = "aspect-[16/9] w-full",
}: {
  imageUrl: string;
  onUploaded: (url: string) => Promise<void> | void;
  label?: string;
  hint?: string;
  className?: string;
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
      // ImageBB down hole ba key invalid hole o form ta save kora jabe।
      const reason = caught instanceof Error ? caught.message : "";
      setError(
        `Image upload failed - ImageBB may be down right now. You can still save without an image.${reason ? ` (${reason})` : ""}`
      );
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        aria-label={label}
        className={`group relative overflow-hidden rounded-xl border border-dashed border-stone-300 bg-stone-50 transition hover:border-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 disabled:cursor-not-allowed ${className}`}
      >
        {imageUrl ? (
          <>
            {/* Uploaded image ekhane-i dekhabe.
                Plain img - karon URL dynamic (jekono host theke ashte pare)।
                eslint-disable-next-line @next/next/no-img-element */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt="Uploaded package preview"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Image thakle hover-e change icon */}
            <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              {isUploading ? (
                <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="size-5" aria-hidden="true" />
              )}
            </span>
          </>
        ) : (
          // Image na thakle hover chara-i upload prompt dekhabe।
          <span className="flex h-full min-h-16 flex-col items-center justify-center gap-1 p-2 text-stone-400">
            {isUploading ? (
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            ) : (
              <ImagePlus className="size-5" aria-hidden="true" />
            )}
            <span className="text-center text-[10px] leading-tight">
              {isUploading ? "Uploading..." : label}
            </span>
          </span>
        )}
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {hint && (
        <p className="text-[11px] text-stone-400">
          {isUploading ? "Uploading..." : hint}
        </p>
      )}
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
