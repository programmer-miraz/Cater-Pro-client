"use client";

import { getClientToken } from "@/lib/token/client-token";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export type ApiEnvelope<T> = {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

export class ApiClientError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
  }
}

// Protected client request: JWT token header-e pathai.
// Token nite existing getClientToken() use kori - notun JWT system banai na.
export async function apiFetch<T>(
  path: string,
  options: { method?: string; body?: unknown } = {}
): Promise<ApiEnvelope<T>> {
  let token: string;

  try {
    token = await getClientToken();
  } catch {
    throw new ApiClientError(401, "Your session has expired. Please sign in again.");
  }

  const response = await fetch(`${API_URL}/api/v1${path}`, {
    method: options.method ?? "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401) {
      throw new ApiClientError(401, "Your session has expired. Please sign in again.");
    }
    if (response.status === 403) {
      throw new ApiClientError(403, "You do not have permission to do this.");
    }
    throw new ApiClientError(response.status, body?.message ?? "Request failed");
  }

  return body as ApiEnvelope<T>;
}
