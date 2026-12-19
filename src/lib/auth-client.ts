import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import { jwtClient } from "better-auth/client/plugins";

// Same-origin /api/auth route use korlei baseURL dim te nai.
// Cross-origin chalale NEXT_PUBLIC_BETTER_AUTH_URL set koro.
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
   plugins: [
    jwtClient(),
    // Server-er auth.ts additionalFields-er sathe milte hobe.
    inferAdditionalFields({
      user: {
        role: { type: "string", required: false },
        disabled: { type: "boolean", required: false },
      },
    }),
  ]
});

export const { signIn, signUp, signOut, useSession } = authClient;
