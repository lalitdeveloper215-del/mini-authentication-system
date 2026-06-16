import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";
import { getCurrentUser } from "@/lib/auth/session";
import { LogoutButton } from "@/components/LogoutButton";

export const metadata: Metadata = {
  title: "Mini Authentication System",
  description: "Token auth, middleware protection, refresh tokens, and mock SSO in Next.js"
};

export default async function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#eef3f8] text-ink antialiased" suppressHydrationWarning>
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <Link href="/" className="text-lg font-bold">
              Mini Auth
            </Link>
            <nav aria-label="Primary navigation" className="flex flex-wrap items-center gap-2 text-sm">
              <Link className="rounded px-3 py-2 hover:bg-panel" href="/">
                Home
              </Link>
              <Link className="rounded px-3 py-2 hover:bg-panel" href="/dashboard">
                Dashboard
              </Link>
              <Link className="rounded px-3 py-2 hover:bg-panel" href="/profile">
                Profile
              </Link>
              <Link className="rounded px-3 py-2 hover:bg-panel" href="/sso">
                SSO
              </Link>
              {user ? (
                <LogoutButton compact />
              ) : (
                <Link className="rounded bg-accent px-3 py-2 font-semibold text-white hover:bg-teal-800" href="/login">
                  Login
                </Link>
              )}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
