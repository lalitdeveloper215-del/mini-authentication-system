export default function SsoPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-lg border border-line bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase text-accent">Conceptual SSO</p>
        <h1 className="mt-2 text-3xl font-bold">Mock Single Sign-On Handshake</h1>
        <p className="mt-3 text-slate-600">
          This flow models the shape of an OAuth/OIDC login without contacting an external provider. The app creates a
          state value, redirects to a local callback, validates the state, then issues local access and refresh tokens.
        </p>
        <a className="mt-6 inline-block rounded bg-accent px-4 py-2 font-semibold text-white hover:bg-teal-800" href="/api/sso/start">
          Start mock SSO
        </a>
      </section>

      <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
        <h2 className="font-semibold">Handshake Path</h2>
        <ol className="mt-4 space-y-3 text-sm text-slate-700">
          <li>1. Browser requests `/api/sso/start`.</li>
          <li>2. Server creates an HTTP-only `mock_sso_state` cookie.</li>
          <li>3. Browser redirects to `/api/sso/callback?code=...&state=...`.</li>
          <li>4. Callback validates state and code, then creates app auth cookies.</li>
          <li>5. Browser lands on `/dashboard?sso=success`.</li>
        </ol>
      </section>
    </div>
  );
}
