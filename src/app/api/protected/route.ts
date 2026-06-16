import { NextRequest } from "next/server";
import { ACCESS_COOKIE, REFRESH_COOKIE, setAuthCookies } from "@/lib/auth/cookies";
import { getUserFromAccessToken, getUserFromRefreshToken } from "@/lib/auth/session";
import { createAuthTokens } from "@/lib/auth/tokens";
import { jsonError, jsonOk } from "@/lib/api-response";

export async function GET(request: NextRequest) {
  const accessUser = await getUserFromAccessToken(request.cookies.get(ACCESS_COOKIE)?.value);
  const refreshUser = accessUser ?? (await getUserFromRefreshToken(request.cookies.get(REFRESH_COOKIE)?.value));

  if (!refreshUser) {
    return jsonError("Authentication required", 401);
  }

  const response = jsonOk({
    data: {
      message: `Protected API data for ${refreshUser.name}`,
      generatedAt: new Date().toISOString(),
      scopes: refreshUser.role === "admin" ? ["read:profile", "read:admin"] : ["read:profile"]
    }
  });

  if (!accessUser) {
    const tokens = await createAuthTokens(refreshUser);
    setAuthCookies(response, tokens);
  }

  return response;
}
