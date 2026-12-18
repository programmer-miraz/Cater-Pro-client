"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient, useSession } from "@/lib/auth-client";
import { normalizeRole } from "@/lib/user-role";

type ProfileUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

function getInitials(name: string | null | undefined) {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

// Session load howar por form mount hoy - tai initial value theke-i set kora jay,
// kono useEffect lagbe na.
function ProfileForm({ user }: { user: ProfileUser }) {
  const { refetch } = useSession();
  const [name, setName] = useState(user.name ?? "");
  const [imageUrl, setImageUrl] = useState(user.image ?? "");
  const [errors, setErrors] = useState<{ name?: string; imageUrl?: string }>({});
  const [success, setSuccess] = useState("");
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const role = normalizeRole(user);

  function validate() {
    const next: { name?: string; imageUrl?: string } = {};
    if (!name.trim()) next.name = "Name is required.";
    if (imageUrl.trim() && !/^https?:\/\//i.test(imageUrl.trim())) {
      next.imageUrl = "Enter a valid URL starting with http:// or https://";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setSuccess("");
    setFormError("");
    if (Object.keys(nextErrors).length > 0) return;

    setIsSaving(true);

    try {
      // Shudhu name ar image update hoy - email/role protected.
      const result = await authClient.updateUser({
        name: name.trim(),
        image: imageUrl.trim() || undefined,
      });

      if (result.error) {
        const message = result.error.message ?? "Could not update your profile.";
        setFormError(message);
        toast.error(message);
        return;
      }

      // Navbar/sidebar soho sob jaygay notun info dekhate session refresh kori.
      await refetch();
      setSuccess("Profile updated successfully.");
      toast.success("Profile updated successfully");
    } catch {
      setFormError("Could not update your profile. Please try again.");
      toast.error("Could not update your profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-stone-900">Profile</h2>
        <p className="text-sm text-stone-500">Manage your account information.</p>
      </div>

      <div className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <Avatar size="lg">
          <AvatarImage src={imageUrl || undefined} alt={name || "User"} />
          <AvatarFallback className="bg-emerald-100 text-sm font-semibold text-emerald-900">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-stone-900">{name || "User"}</p>
          <p className="truncate text-xs text-stone-500">{user.email}</p>
          <span className="mt-1 inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-800 uppercase">
            {role}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Full name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="h-10 rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal outline-none focus:border-emerald-700"
          />
          {errors.name && <span className="text-xs font-normal text-red-600">{errors.name}</span>}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Email
          <input
            type="email"
            value={user.email ?? ""}
            readOnly
            disabled
            className="h-10 cursor-not-allowed rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-normal text-stone-400"
          />
          <span className="text-[11px] font-normal text-stone-400">Email cannot be changed here.</span>
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Profile image URL
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://example.com/photo.jpg"
            aria-invalid={Boolean(errors.imageUrl)}
            className="h-10 rounded-lg border border-stone-300 bg-white px-3 text-sm font-normal outline-none focus:border-emerald-700"
          />
          {errors.imageUrl && (
            <span className="text-xs font-normal text-red-600">{errors.imageUrl}</span>
          )}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Role
          <input
            type="text"
            value={role}
            readOnly
            disabled
            className="h-10 cursor-not-allowed rounded-lg border border-stone-200 bg-stone-50 px-3 text-sm font-normal text-stone-400 capitalize"
          />
          <span className="text-[11px] font-normal text-stone-400">
            Roles are assigned by the platform admin only.
          </span>
        </label>

        {formError && (
          <p className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700" role="alert">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            {formError}
          </p>
        )}
        {success && (
          <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-800" role="status">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="h-10 w-full cursor-pointer rounded-full bg-emerald-900 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Saving..." : "Save changes"}
        </button>
      </form>
    </div>
  );
}

export default function CustomerProfilePage() {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="mx-auto max-w-xl space-y-4" aria-hidden="true">
        <div className="h-8 w-40 animate-pulse rounded-lg bg-stone-100" />
        <div className="h-24 animate-pulse rounded-2xl bg-stone-100" />
        <div className="h-72 animate-pulse rounded-2xl bg-stone-100" />
      </div>
    );
  }

  if (!session?.user) return null;

  return <ProfileForm user={session.user} />;
}
