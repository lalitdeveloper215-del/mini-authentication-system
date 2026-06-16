import type { MockUser, SafeUser } from "./types";

export const mockUsers: MockUser[] = [
  {
    id: "usr_admin",
    email: "admin@example.com",
    password: "password123",
    name: "Lalit Admin",
    role: "admin",
    provider: "credentials"
  },
  {
    id: "usr_member",
    email: "member@example.com",
    password: "password123",
    name: "Demo Member",
    role: "member",
    provider: "credentials"
  }
];

export const mockSsoUser: SafeUser = {
  id: "usr_sso",
  email: "sso.user@example.com",
  name: "Mock SSO User",
  role: "member",
  provider: "mock-sso"
};

export function toSafeUser(user: MockUser): SafeUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    provider: user.provider
  };
}

export function findUserByCredentials(email: string, password: string): SafeUser | null {
  const user = mockUsers.find(
    (candidate) => candidate.email.toLowerCase() === email.toLowerCase() && candidate.password === password
  );

  return user ? toSafeUser(user) : null;
}

export function findUserById(id: string): SafeUser | null {
  const credentialUser = mockUsers.find((candidate) => candidate.id === id);

  if (credentialUser) {
    return toSafeUser(credentialUser);
  }

  if (mockSsoUser.id === id) {
    return mockSsoUser;
  }

  return null;
}
