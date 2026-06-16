import type { NextResponse } from "next/server";
import type { AuthTokens } from "./types";

export const ACCESS_COOKIE = "access_token";
export const REFRESH_COOKIE = "refresh_token";
export const SSO_STATE_COOKIE = "mock_sso_state";

const authCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/"
};

export function setAuthCookies(response: NextResponse, tokens: AuthTokens): void {
  response.cookies.set(ACCESS_COOKIE, tokens.accessToken, {
    ...authCookieOptions,
    maxAge: Math.max(tokens.accessExpiresAt - Math.floor(Date.now() / 1000), 0)
  });
  response.cookies.set(REFRESH_COOKIE, tokens.refreshToken, {
    ...authCookieOptions,
    maxAge: Math.max(tokens.refreshExpiresAt - Math.floor(Date.now() / 1000), 0)
  });
}

export function clearAuthCookies(response: NextResponse): void {
  response.cookies.set(ACCESS_COOKIE, "", { ...authCookieOptions, maxAge: 0 });
  response.cookies.set(REFRESH_COOKIE, "", { ...authCookieOptions, maxAge: 0 });
}

export function setSsoStateCookie(response: NextResponse, state: string): void {
  response.cookies.set(SSO_STATE_COOKIE, state, {
    ...authCookieOptions,
    maxAge: 60 * 5
  });
}

export function clearSsoStateCookie(response: NextResponse): void {
  response.cookies.set(SSO_STATE_COOKIE, "", { ...authCookieOptions, maxAge: 0 });
}
