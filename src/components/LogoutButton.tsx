"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function logout() {
    setIsLoading(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={logout}
      disabled={isLoading}
      className={`rounded border border-line font-semibold hover:bg-panel disabled:cursor-not-allowed disabled:opacity-60 ${
        compact ? "px-3 py-2 text-sm" : "px-4 py-2"
      }`}
    >
      {isLoading ? "Signing out..." : "Logout"}
    </button>
  );
}
