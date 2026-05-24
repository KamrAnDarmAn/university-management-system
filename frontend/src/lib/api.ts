import { ADMIN_BASE_URL, BASE_URL } from "../constants";
import { useSession } from "@/store/useSession";

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

function getAuthHeaders(): HeadersInit {
  const token = useSession.getState().token;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    return {
      success: false,
      error: body.error ?? body.message ?? `Request failed (${response.status})`,
    };
  }

  if (body.data !== undefined) {
    return { success: true, data: body.data as T, message: body.message };
  }

  return { success: true, data: body as T, message: body.message };
}

export async function registerUser(payload: {
  email: string;
  password: string;
  role: "STUDENT" | "FACULTY" | "ADMIN";
  profileData: Record<string, unknown>;
}) {
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await response.json();
  if (!response.ok) {
    return { success: false as const, error: body.error ?? "Registration failed" };
  }
  return { success: true as const, data: body.data };
}

export async function adminRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const url = `${ADMIN_BASE_URL}${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    return {
      success: false,
      error: body.error ?? body.message ?? `Request failed (${response.status})`,
    };
  }
  if (body.data !== undefined) {
    return { success: true, data: body.data as T, message: body.message };
  }
  return { success: true, data: body as T, message: body.message };
}
