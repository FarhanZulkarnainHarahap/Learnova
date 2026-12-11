import "server-only";
import { isIP } from "node:net";
import { headers } from "next/headers";

/** A user as the API returns it (`publicUser` in Learnova-Api). */
export type ApiUser = {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "INSTRUCTOR" | "ADMIN";
  status: "ACTIVE" | "PENDING" | "SUSPENDED";
};

export type ApiResult<T> =
  | { ok: true; status: number; data: T }
  | { ok: false; status: number; code: string; message: string };

const TIMEOUT_MS = 8000;

function apiBase() {
  const url = process.env.LEARNOVA_API_URL;
  if (!url) throw new Error("LEARNOVA_API_URL is not set");
  return url.replace(/\/+$/, "");
}

/**
 * The visitor's IP as set by the proxy in front of this app (rightmost
 * X-Forwarded-For entry, the one the proxy appended). Only sent to the API
 * together with the shared web key.
 */
async function visitorIp() {
  const forwarded = (await headers()).get("x-forwarded-for");
  const candidate = forwarded?.split(",").at(-1)?.trim();
  return candidate && isIP(candidate) ? candidate : undefined;
}

/**
 * Server-side call to Learnova-Api. Never throws for HTTP errors: returns the
 * API's `{ error: { code, message } }` as a failed result. Network failures
 * and timeouts become status 0 with code `API_UNAVAILABLE`.
 */
export async function apiRequest<T>(
  path: string,
  options: { method?: "GET" | "POST"; body?: unknown; token?: string; forwardVisitor?: boolean } = {},
): Promise<ApiResult<T>> {
  const requestHeaders: Record<string, string> = { accept: "application/json" };
  if (options.body !== undefined) requestHeaders["content-type"] = "application/json";
  if (options.token) requestHeaders.authorization = `Bearer ${options.token}`;

  const webKey = process.env.LEARNOVA_WEB_KEY;
  if (options.forwardVisitor && webKey) {
    const ip = await visitorIp();
    if (ip) {
      requestHeaders["x-learnova-web-key"] = webKey;
      requestHeaders["x-learnova-client-ip"] = ip;
    }
  }

  let response: Response;
  try {
    response = await fetch(`${apiBase()}/api${path}`, {
      method: options.method ?? "GET",
      headers: requestHeaders,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    return { ok: false, status: 0, code: "API_UNAVAILABLE", message: "API unreachable" };
  }

  const payload: unknown = await response.json().catch(() => null);
  if (response.ok) return { ok: true, status: response.status, data: payload as T };

  const error = (payload as { error?: { code?: unknown; message?: unknown } } | null)?.error;
  return {
    ok: false,
    status: response.status,
    code: typeof error?.code === "string" ? error.code : "REQUEST_FAILED",
    message: typeof error?.message === "string" ? error.message : "",
  };
}
