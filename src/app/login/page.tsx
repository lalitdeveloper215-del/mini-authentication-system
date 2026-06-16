import Link from "next/link";
import { LoginForm } from "./LoginForm";

type LoginPageProps = {
  searchParams: Promise<{
    next?: string;
    sso?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[1fr_1.2fr]">
      <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <p className="mt-3 text-sm text-slate-600">
          Use the seeded credentials or start the mock SSO handshake. Successful sign-in sets HTTP-only access and
          refresh token cookies.
        </p>
        <dl className="mt-5 space-y-3 rounded bg-panel p-4 text-sm">
          <div>
            <dt className="font-semibold">Email</dt>
            <dd>admin@example.com</dd>
          </div>
          <div>
            <dt className="font-semibold">Password</dt>
            <dd>password123</dd>
          </div>
        </dl>
        <Link className="mt-5 inline-block text-sm font-semibold text-accent hover:underline" href="/">
          Back to home
        </Link>
      </section>

      <LoginForm nextPath={params.next ?? "/dashboard"} ssoFailed={params.sso === "failed"} />
    </div>
  );
}
