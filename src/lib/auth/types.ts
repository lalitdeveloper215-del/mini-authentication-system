export type TokenKind = "access" | "refresh";

export type UserRole = "admin" | "member";

export type SafeUser = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  provider: "credentials" | "mock-sso";
};

export type MockUser = SafeUser & {
  password: string;
};

export type TokenPayload = SafeUser & {
  type: TokenKind;
  iat: number;
  exp: number;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  accessExpiresAt: number;
  refreshExpiresAt: number;
};
