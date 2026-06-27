import type { PublicUser } from "@/lib/auth/types";
import { service } from "@/services/service";

export type LoginPayload = {
  email: FormDataEntryValue | string | null;
  password: FormDataEntryValue | string | null;
};

export type RegisterPayload = LoginPayload & {
  name: FormDataEntryValue | string | null;
  mobile: FormDataEntryValue | string | null;
};

export type AuthResponse = {
  user: PublicUser | null;
};

export function login(payload: LoginPayload) {
  return service.post<AuthResponse, LoginPayload>("/api/auth/login", payload);
}

export function register(payload: RegisterPayload) {
  return service.post<AuthResponse, RegisterPayload>("/api/auth/register", payload);
}

export function logout() {
  return service.post<{ ok: boolean }>("/api/auth/logout");
}

export function getCurrentUser() {
  return service.get<AuthResponse>("/api/auth/me");
}

