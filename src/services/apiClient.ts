import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";

const rawApiUrl = import.meta.env.VITE_API_URL as string | undefined;
export const API_KEY = import.meta.env.VITE_API_KEY as string | undefined;

export const API_URL = rawApiUrl?.replace(/\/$/, "") ?? "";

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 30_000,
  headers: {
    "Content-Type": "application/json",
    ...(API_KEY ? { "x-api-key": API_KEY } : {}),
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (!API_URL) {
    return Promise.reject(new Error("VITE_API_URL não configurada no ambiente."));
  }

  const token = localStorage.getItem("rsi_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; error?: string }>) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Erro ao comunicar com a API.";

    return Promise.reject(new Error(message));
  },
);

export type HealthResponse = {
  status: string;
  service: string;
  environment: string;
  timestamp: string;
};

/** Health check — útil para validar integração front ↔ backend */
export async function fetchHealth(): Promise<HealthResponse> {
  const { data } = await apiClient.get<HealthResponse>("/health");
  return data;
}
