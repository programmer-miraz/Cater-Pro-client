import type { ApiEnvelope } from "@/lib/api";
import { getServerJwtToken } from "@/lib/token/server-token";

const API_URL =
  process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

// Server component theke Express API call.
// auth: true hole existing getServerJwtToken() diye JWT pathai.
export async function serverApiFetch<T>(
  path: string,
  options: { auth?: boolean } = {}
): Promise<ApiEnvelope<T>> {
  const headers: Record<string, string> = { Accept: "application/json" };

  if (options.auth !== false) {
    const token = await getServerJwtToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}/api/v1${path}`, {
    headers,
    cache: "no-store",
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(body?.message ?? `Request failed (${response.status})`);
    error.name = response.status === 404 ? "NotFoundError" : "ApiError";
    throw error;
  }

  return body as ApiEnvelope<T>;
}
