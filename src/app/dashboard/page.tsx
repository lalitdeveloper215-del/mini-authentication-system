import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/LogoutButton";
import { TokenDebugPanel } from "@/components/TokenDebugPanel";
import { getCurrentUser } from "@/lib/auth/session";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-line bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase text-accent">Protected Route</p>
            <h1 className="mt-2 text-3xl font-bold">Dashboard</h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              This page is protected by middleware. If the access token expires, middleware attempts to refresh it before
              allowing the page request.
            </p>
          </div>
          <LogoutButton />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-lg border border-line bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-500">Name</h2>
          <p className="mt-2 text-lg font-bold">{user.name}</p>
        </article>
        <article className="rounded-lg border border-line bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-500">Role</h2>
          <p className="mt-2 text-lg font-bold capitalize">{user.role}</p>
        </article>
        <article className="rounded-lg border border-line bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-500">Provider</h2>
          <p className="mt-2 text-lg font-bold">{user.provider}</p>
        </article>
      </section>

      <TokenDebugPanel />
    </div>
  );
}
