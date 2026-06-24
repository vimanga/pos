// src/hooks/useAuth.ts
"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

export function useAuth() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const isAuthenticated = status === "authenticated";
  const isLoading = status === "loading";
  const isAdmin = session?.user?.role === "ADMIN";

  const logout = useCallback(async () => {
    await signOut({ redirect: false });
    router.push("/login");
    router.refresh();
  }, [router]);

  const requireAdmin = useCallback(() => {
    if (!isAdmin) {
      router.push("/dashboard?error=forbidden");
      return false;
    }
    return true;
  }, [isAdmin, router]);

  return {
    user: session?.user ?? null,
    session,
    isAuthenticated,
    isLoading,
    isAdmin,
    logout,
    requireAdmin,
  };
}
