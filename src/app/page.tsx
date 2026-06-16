import Link from "next/link";
import { AuthStatus } from "@/components/AuthStatus";
import { getCurrentUser } from "@/lib/auth/session";

export default async function HomePage() {
  const user = await getCurrentUser();

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-line bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase text-accent">Next.js App Router Auth Lab</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-4xl">
          Secure token authentication, middleware protection, refresh flow, and mock SSO.
        </h1>
        <p className="mt-4 max-w-3xl text-slate-600">
          This mini application uses mocked backend route handlers and HTTP-only cookies to demonstrate a production-style
          authentication architecture without a database or third-party identity provider.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="rounded bg-accent px-4 py-2 font-semibold text-white hover:bg-teal-800" href="/dashboard">
            Open dashboard
          </Link>
          <Link className="rounded border border-line px-4 py-2 font-semibold hover:bg-panel" href="/login">
            Test login
          </Link>
        </div>
      </section>

      <AuthStatus user={user} />

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Middleware", "Protects dashboard, profile, and protected API routes before rendering."],
          ["Refresh Tokens", "Short access tokens can be renewed through a longer-lived refresh token."],
          ["Mock SSO", "A local redirect handshake models OAuth/OIDC state and callback behavior."]
        ].map(([title, description]) => (
          <article key={title} className="rounded-lg border border-line bg-white p-5 shadow-sm">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">{description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
