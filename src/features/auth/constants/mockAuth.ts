import type { LoginRequest, LoginResponse, User } from "../types/auth.types";

export const MOCK_USERS: User[] = [
  {
    id: "1",
    nama: "Siddik Super Admin",
    email: "admin@uika-bogor.ac.id",
    roles: ["SUPER_ADMIN", "ADMIN_KEUANGAN"],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];

function encodeBase64(value: string): string {
  if (typeof globalThis.btoa === "function") {
    return globalThis.btoa(value);
  }
  return value;
}

export function resolveMockLogin(credentials: LoginRequest): LoginResponse {
  const email = credentials.email || "admin@uika-bogor.ac.id";
  const user: User = MOCK_USERS.find((u) => u.email === email) || {
    id: "1",
    nama: "Siddik Super Admin",
    email,
    roles: ["SUPER_ADMIN", "ADMIN_KEUANGAN"],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };

  return {
    user,
    token: `mock-jwt-token-${encodeBase64(user.email)}`,
    expiresIn: "24h",
  };
}

