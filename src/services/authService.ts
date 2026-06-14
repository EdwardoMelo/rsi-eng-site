import { apiClient } from "./apiClient";

const TOKEN_KEY = "rsi_admin_token";

export type UserRole = "admin" | "viewer";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
};

export type LoginResponse = {
  accessToken: string;
  user: AuthUser;
};

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", {
    email,
    password,
  });

  setStoredToken(data.accessToken);
  return data;
}

export async function fetchMe(): Promise<AuthUser> {
  const { data } = await apiClient.get<AuthUser>("/auth/me");
  return data;
}

export function logout(): void {
  clearStoredToken();
}

export const authService = {
  login,
  fetchMe,
  logout,
  getStoredToken,
  setStoredToken,
  clearStoredToken,
};

export default authService;
