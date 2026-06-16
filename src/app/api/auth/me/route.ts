import { NextRequest } from "next/server";
import { ACCESS_COOKIE, REFRESH_COOKIE, setAuthCookies } from "@/lib/auth/cookies";
import { getUserFromAccessToken, getUserFromRefreshToken } from "@/lib/auth/session";
import { createAuthTokens } from "@/lib/auth/tokens";
import { jsonError, jsonOk } from "@/lib/api-response";

export async function GET(request: NextRequest) {
  const accessUser = await getUserFromAccessToken(request.cookies.get(ACCESS_COOKIE)?.value);

  if (accessUser) {
    return jsonOk({ user: accessUser });
  }

  const refreshUser = await getUserFromRefreshToken(request.cookies.get(REFRESH_COOKIE)?.value);

  if (!refreshUser) {
    return jsonError("Authentication required", 401);
  }

  const tokens = await createAuthTokens(refreshUser);
  const response = jsonOk({ user: refreshUser });
  setAuthCookies(response, tokens);
  return response;
}
