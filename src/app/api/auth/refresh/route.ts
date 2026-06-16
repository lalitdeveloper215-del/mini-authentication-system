import { NextRequest, NextResponse } from "next/server";
import { REFRESH_COOKIE, setAuthCookies } from "@/lib/auth/cookies";
import { refreshAccessToken } from "@/lib/auth/session";
import { jsonError } from "@/lib/api-response";

export async function POST(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  const tokens = await refreshAccessToken(refreshToken);

  if (!tokens) {
    return jsonError("Refresh token is missing or invalid", 401);
  }

  const response = NextResponse.json({
    ok: true,
    session: {
      accessExpiresAt: tokens.accessExpiresAt,
      refreshExpiresAt: tokens.refreshExpiresAt
    }
  });

  setAuthCookies(response, tokens);
  return response;
}
