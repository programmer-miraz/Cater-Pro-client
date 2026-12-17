"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { signOut } from "@/lib/auth-client";

// Navbar ar dashboard sidebar - duijaygay ek-i sign-out logic.
export function useSignOut() {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");

  // Return kore true/false - caller bujhte pare sign-out holo ki hoyni.
  async function handleSignOut(): Promise<boolean> {
    // Duibar duibar click korle second request pathabo na.
    if (isSigningOut) return false;

    setSignOutError("");
    setIsSigningOut(true);

    try {
      const result = await signOut();

      if (result.error) {
        setSignOutError("Sign out failed. Please try again.");
        return false;
      }

      // Session sesh - public home page-e pathai.
      router.push("/");
      router.refresh();
      return true;
    } catch {
      setSignOutError("Sign out failed. Please try again.");
      return false;
    } finally {
      setIsSigningOut(false);
    }
  }

  return { handleSignOut, isSigningOut, signOutError };
}
