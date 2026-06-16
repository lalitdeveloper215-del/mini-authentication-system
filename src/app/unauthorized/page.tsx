import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <section className="mx-auto max-w-2xl rounded-lg border border-line bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-bold">Unauthorized</h1>
      <p className="mt-3 text-slate-600">You do not have permission to access this resource.</p>
      <Link className="mt-6 inline-block rounded bg-accent px-4 py-2 font-semibold text-white hover:bg-teal-800" href="/login">
        Sign in
      </Link>
    </section>
  );
}
