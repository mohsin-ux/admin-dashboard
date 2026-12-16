import axios from "axios";
import { useAuthStore } from "@/store/auth-store";

export interface ApiErrorResponse {
  message?: string | string[];
  errors?: Record<string, string[]>;
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

// Pages that are reachable without a session. A failed refresh on these
// pages must not bounce the visitor to the sign-in screen.
const PUBLIC_AUTH_PATHS = [
  "/signin",
  "/signup",
  "/forgot-password",
  "/reset-password",
];

export function isPublicAuthPath(pathname: string) {
  return PUBLIC_AUTH_PATHS.includes(pathname);
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;
    const url = original?.url ?? "";

    if (status === 401 && url.includes("/auth/refresh")) {
      useAuthStore.getState().clearUser();
      if (!isPublicAuthPath(window.location.pathname)) {
        window.location.href = "/signin";
      }
      return Promise.reject(error);
    }

    const isAuthEndpoint =
      url.includes("/auth/login") ||
      url.includes("/auth/change-password") ||
      url.includes("/auth/forgot-password") ||
      url.includes("/auth/reset-password") ||
      url.includes("/auth/refresh") ||
      url.includes("/auth/logout");

    if (status !== 401 || !original || original._retry || isAuthEndpoint) {
      return Promise.reject(error);
    }
    original._retry = true;

    try {
      await axios.post(
        `${api.defaults.baseURL}/auth/refresh`,
        {},
        { withCredentials: true },
      );
      return api(original);
    } catch {
      useAuthStore.getState().clearUser();
      if (!isPublicAuthPath(window.location.pathname)) {
        window.location.href = "/signin";
      }
      return Promise.reject(error);
    }
  },
);

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as ApiErrorResponse | undefined;
    const message = data?.message;
    if (Array.isArray(message)) {
      if (message.length > 0) return message[0];
    } else if (message) {
      return message;
    }
    const firstFieldError = Object.values(data?.errors ?? {})[0]?.[0];
    if (firstFieldError) {
      return firstFieldError;
    }

    switch (error.response?.status) {
      case 400:
        return "Please check the information and try again.";
      case 401:
        return "Your session has expired. Please log in again.";
      case 403:
        return "You do not have permission to perform this action.";
      case 404:
        return "The requested resource was not found.";
    }
  }
  return fallback;
}
