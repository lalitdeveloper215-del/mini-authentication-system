import { cookies } from "next/headers";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "./cookies";
import { findUserById } from "./mock-users";
import { createAuthTokens, verifyToken } from "./tokens";
import type { SafeUser } from "./types";

export async function getUserFromAccessToken(accessToken: string | undefined): Promise<SafeUser | null> {
  const payload = await verifyToken(accessToken, "access");

  if (!payload) {
    return null;
  }

  return findUserById(payload.id);
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  const cookieStore = await cookies();
  const accessUser = await getUserFromAccessToken(cookieStore.get(ACCESS_COOKIE)?.value);

  if (accessUser) {
    return accessUser;
  }

  return getUserFromRefreshToken(cookieStore.get(REFRESH_COOKIE)?.value);
}

export async function refreshAccessToken(refreshToken: string | undefined) {
  const payload = await verifyToken(refreshToken, "refresh");

  if (!payload) {
    return null;
  }

  const user = findUserById(payload.id);

  if (!user) {
    return null;
  }

  return createAuthTokens(user);
}

export async function getUserFromRefreshToken(refreshToken: string | undefined): Promise<SafeUser | null> {
  const payload = await verifyToken(refreshToken, "refresh");

  if (!payload) {
    return null;
  }

  return findUserById(payload.id);
}
