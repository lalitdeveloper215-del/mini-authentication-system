import { NextRequest, NextResponse } from "next/server";
import { SSO_STATE_COOKIE, clearSsoStateCookie, setAuthCookies } from "@/lib/auth/cookies";
import { mockSsoUser } from "@/lib/auth/mock-users";
import { createAuthTokens } from "@/lib/auth/tokens";

export async function GET(request: NextRequest) {
  const incomingState = request.nextUrl.searchParams.get("state");
  const storedState = request.cookies.get(SSO_STATE_COOKIE)?.value;
  const code = request.nextUrl.searchParams.get("code");

  if (!incomingState || !storedState || incomingState !== storedState || code !== "mock_provider_code") {
    return NextResponse.redirect(new URL("/login?sso=failed", request.url));
  }

  const tokens = await createAuthTokens(mockSsoUser);
  const response = NextResponse.redirect(new URL("/dashboard?sso=success", request.url));
  setAuthCookies(response, tokens);
  clearSsoStateCookie(response);
  return response;
}
