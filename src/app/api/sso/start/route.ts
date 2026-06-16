import { NextRequest, NextResponse } from "next/server";
import { setSsoStateCookie } from "@/lib/auth/cookies";

export async function GET(request: NextRequest) {
  const state = crypto.randomUUID();
  const callbackUrl = new URL("/api/sso/callback", request.url);
  callbackUrl.searchParams.set("code", "mock_provider_code");
  callbackUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(callbackUrl);
  setSsoStateCookie(response, state);
  return response;
}
