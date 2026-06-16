import { NextResponse } from "next/server";
import { setAuthCookies } from "@/lib/auth/cookies";
import { findUserByCredentials } from "@/lib/auth/mock-users";
import { createAuthTokens } from "@/lib/auth/tokens";
import { jsonError } from "@/lib/api-response";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: string; password?: string } | null;

  if (!body?.email || !body?.password) {
    return jsonError("Email and password are required", 400);
  }

  const user = findUserByCredentials(body.email, body.password);

  if (!user) {
    return jsonError("Invalid email or password", 401);
  }

  const tokens = await createAuthTokens(user);
  const response = NextResponse.json({
    ok: true,
    user,
    session: {
      accessExpiresAt: tokens.accessExpiresAt,
      refreshExpiresAt: tokens.refreshExpiresAt
    }
  });

  setAuthCookies(response, tokens);
  return response;
}
