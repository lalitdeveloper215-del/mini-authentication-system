import Link from "next/link";
import type { SafeUser } from "@/lib/auth/types";

export function AuthStatus({ user }: { user: SafeUser | null }) {
  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold">Session Status</h2>
          <p className="mt-1 text-sm text-slate-600">
            {user ? `Signed in as ${user.name} using ${user.provider}.` : "No active session."}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            user ? "bg-teal-50 text-teal-800" : "bg-amber-50 text-amber-800"
          }`}
        >
          {user ? "Authenticated" : "Guest"}
        </span>
      </div>
      {!user ? (
        <div className="mt-4 flex flex-wrap gap-3">
          <Link className="rounded bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800" href="/login">
            Sign in
          </Link>
          <Link className="rounded border border-line px-4 py-2 text-sm font-semibold hover:bg-panel" href="/sso">
            Try mock SSO
          </Link>
        </div>
      ) : null}
    </section>
  );
}
