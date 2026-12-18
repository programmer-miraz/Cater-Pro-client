import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

// Same-origin /api/auth route use korlei baseURL dim te nai.
// Cross-origin chalale NEXT_PUBLIC_BETTER_AUTH_URL set koro.
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
   plugins: [
    jwtClient() 
  ]
});

export const { signIn, signUp, signOut, useSession } = authClient;
