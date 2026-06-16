"use client";

import { useState } from "react";

type ApiResult = {
  label: string;
  status: number;
  body: unknown;
};

async function callApi(label: string, url: string, init?: RequestInit): Promise<ApiResult> {
  const response = await fetch(url, init);
  const body = await response.json().catch(() => null);
  return {
    label,
    status: response.status,
    body
  };
}

export function TokenDebugPanel() {
  const [result, setResult] = useState<ApiResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function run(label: string, url: string, init?: RequestInit) {
    setIsLoading(true);
    setResult(await callApi(label, url, init));
    setIsLoading(false);
  }

  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold">Auth Flow Tester</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Exercise the mock APIs without exposing raw token values in the UI.
          </p>
        </div>
        {isLoading ? <span className="text-sm font-medium text-slate-500">Running...</span> : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button className="rounded bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800" onClick={() => run("Current user", "/api/auth/me")}>
          Current user
        </button>
        <button className="rounded border border-line px-4 py-2 text-sm font-semibold hover:bg-panel" onClick={() => run("Protected API", "/api/protected")}>
          Protected API
        </button>
        <button className="rounded border border-line px-4 py-2 text-sm font-semibold hover:bg-panel" onClick={() => run("Refresh token", "/api/auth/refresh", { method: "POST" })}>
          Refresh token
        </button>
      </div>

      <pre className="mt-4 max-h-80 overflow-auto rounded bg-slate-950 p-4 text-xs leading-6 text-slate-100">
        {result ? JSON.stringify(result, null, 2) : "No API call run yet."}
      </pre>
    </section>
  );
}
