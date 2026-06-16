import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, REFRESH_COOKIE, setAuthCookies } from "@/lib/auth/cookies";
import { findUserById } from "@/lib/auth/mock-users";
import { createAuthTokens, verifyToken } from "@/lib/auth/tokens";

const protectedPages = ["/dashboard", "/profile"];
const protectedApis = ["/api/protected"];

function isProtectedPage(pathname: string): boolean {
  return protectedPages.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

function isProtectedApi(pathname: string): boolean {
  return protectedApis.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

function redirectToLogin(request: NextRequest): NextResponse {
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const protectedPage = isProtectedPage(pathname);
  const protectedApi = isProtectedApi(pathname);

  if (!protectedPage && !protectedApi) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  const accessPayload = await verifyToken(accessToken, "access");

  if (accessPayload) {
    return NextResponse.next();
  }

  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  const refreshPayload = await verifyToken(refreshToken, "refresh");

  if (refreshPayload) {
    const user = findUserById(refreshPayload.id);

    if (user) {
      const response = NextResponse.next();
      const tokens = await createAuthTokens(user);
      setAuthCookies(response, tokens);
      return response;
    }
  }

  if (protectedApi) {
    return NextResponse.json({ ok: false, error: "Authentication required" }, { status: 401 });
  }

  return redirectToLogin(request);
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/api/protected/:path*"]
};
