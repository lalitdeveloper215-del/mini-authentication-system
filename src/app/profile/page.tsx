import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login?next=/profile");
  }

  return (
    <section className="rounded-lg border border-line bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase text-accent">Protected Route</p>
      <h1 className="mt-2 text-3xl font-bold">Profile</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded border border-line p-4">
          <h2 className="text-sm font-semibold text-slate-500">User ID</h2>
          <p className="mt-2 font-mono text-sm">{user.id}</p>
        </div>
        <div className="rounded border border-line p-4">
          <h2 className="text-sm font-semibold text-slate-500">Email</h2>
          <p className="mt-2">{user.email}</p>
        </div>
        <div className="rounded border border-line p-4">
          <h2 className="text-sm font-semibold text-slate-500">Name</h2>
          <p className="mt-2">{user.name}</p>
        </div>
        <div className="rounded border border-line p-4">
          <h2 className="text-sm font-semibold text-slate-500">Auth Provider</h2>
          <p className="mt-2">{user.provider}</p>
        </div>
      </div>
    </section>
  );
}
