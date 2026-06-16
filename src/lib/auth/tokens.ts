import type { SafeUser, TokenKind, TokenPayload } from "./types";

const ACCESS_TOKEN_TTL_SECONDS = 60;
const REFRESH_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;
const encoder = new TextEncoder();

function getSecret(): string {
  return process.env.AUTH_SECRET ?? "development-only-change-this-auth-secret";
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(value: string): Uint8Array {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

function base64UrlEncodeJson(value: unknown): string {
  return bytesToBase64Url(encoder.encode(JSON.stringify(value)));
}

function base64UrlDecodeJson<T>(value: string): T {
  const bytes = base64UrlToBytes(value);
  return JSON.parse(new TextDecoder().decode(bytes)) as T;
}

async function getSigningKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function sign(input: string): Promise<string> {
  const key = await getSigningKey();
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(input));
  return bytesToBase64Url(new Uint8Array(signature));
}

export function getTokenExpiry(kind: TokenKind, issuedAt = nowInSeconds()): number {
  return issuedAt + (kind === "access" ? ACCESS_TOKEN_TTL_SECONDS : REFRESH_TOKEN_TTL_SECONDS);
}

export function nowInSeconds(): number {
  return Math.floor(Date.now() / 1000);
}

export async function createToken(user: SafeUser, kind: TokenKind): Promise<{ token: string; expiresAt: number }> {
  const issuedAt = nowInSeconds();
  const expiresAt = getTokenExpiry(kind, issuedAt);
  const header = base64UrlEncodeJson({ alg: "HS256", typ: "JWT" });
  const payload = base64UrlEncodeJson({
    ...user,
    type: kind,
    iat: issuedAt,
    exp: expiresAt
  } satisfies TokenPayload);
  const unsignedToken = `${header}.${payload}`;
  const signature = await sign(unsignedToken);

  return {
    token: `${unsignedToken}.${signature}`,
    expiresAt
  };
}

export async function verifyToken(token: string | undefined, expectedKind: TokenKind): Promise<TokenPayload | null> {
  if (!token) {
    return null;
  }

  const parts = token.split(".");

  if (parts.length !== 3) {
    return null;
  }

  const [header, payload, signature] = parts;
  const expectedSignature = await sign(`${header}.${payload}`);

  if (signature !== expectedSignature) {
    return null;
  }

  try {
    const decoded = base64UrlDecodeJson<TokenPayload>(payload);

    if (decoded.type !== expectedKind || decoded.exp <= nowInSeconds()) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

export async function createAuthTokens(user: SafeUser) {
  const access = await createToken(user, "access");
  const refresh = await createToken(user, "refresh");

  return {
    accessToken: access.token,
    refreshToken: refresh.token,
    accessExpiresAt: access.expiresAt,
    refreshExpiresAt: refresh.expiresAt
  };
}
