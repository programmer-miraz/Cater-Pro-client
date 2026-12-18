// ImageBB-e image upload kore public URL ferot dey.
// Ei helper-i avatar, package image - sob jaygay use hoy.
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function uploadToImageBB(file: File): Promise<string> {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!apiKey) throw new Error("ImageBB API key is not configured.");

  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: "POST",
    body: formData,
  });

  const body = await response.json().catch(() => null);

  if (!response.ok || !body?.success) {
    throw new Error(body?.error?.message ?? "Image upload failed. Please try again.");
  }

  return body.data.display_url ?? body.data.url;
}

// File type/size check - upload korar age.
export function validateImageFile(file: File): string | null {
  if (!file.type.startsWith("image/")) return "Please choose an image file.";
  if (file.size > MAX_IMAGE_SIZE) return "Image must be 5 MB or smaller.";
  return null;
}
