import { createAuthClient } from "better-auth/react";

// Same-origin /api/auth route use korlei baseURL dim te nai.
// Cross-origin chalale NEXT_PUBLIC_BETTER_AUTH_URL set koro.
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
});

export const { signIn, signUp, signOut, useSession } = authClient;
