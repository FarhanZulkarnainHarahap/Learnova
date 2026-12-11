import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiRequest, type ApiUser } from "./api";

export const SESSION_COOKIE = "learnova_session";
const FALLBACK_LIFETIME_S = 60 * 60;
const MAX_LIFETIME_S = 7 * 24 * 60 * 60;

export type DashboardRole = "student" | "lecture" | "admin";

export const dashboardFor: Record<ApiUser["role"], { role: DashboardRole; href: string }> = {
  STUDENT: { role: "student", href: "/dashboard/student" },
  INSTRUCTOR: { role: "lecture", href: "/dashboard/lecture" },
  ADMIN: { role: "admin", href: "/dashboard/admin" },
};

/** Seconds until the JWT's `exp`, read without verifying (the API verifies). */
function cookieLifetime(token: string) {
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1] ?? "", "base64url").toString("utf8")) as { exp?: unknown };
    if (typeof payload.exp === "number") {
      const seconds = Math.floor(payload.exp - Date.now() / 1000);
      if (seconds > 0) return Math.min(seconds, MAX_LIFETIME_S);
    }
  } catch {
    // Not a decodable JWT: fall through to the default.
  }
  return FALLBACK_LIFETIME_S;
}

/** Stores the API token where browser scripts cannot read it. Server Actions only. */
export async function setSession(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: cookieLifetime(token),
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export type SessionState =
  | { state: "anonymous" }
  | { state: "user"; user: ApiUser }
  | { state: "unavailable" };

/**
 * The current user, verified by the API on every request (`GET /auth/me`
 * checks signature, expiry, account status and session version). Memoised
 * per render pass.
 */
export const getSession = cache(async (): Promise<SessionState> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return { state: "anonymous" };
  const result = await apiRequest<ApiUser>("/auth/me", { token });
  if (result.ok) return { state: "user", user: result.data };
  if (result.status === 0 || result.status >= 500) return { state: "unavailable" };
  return { state: "anonymous" };
});

export class ApiUnavailableError extends Error {
  constructor() {
    super("Learnova API is unavailable");
  }
}

/**
 * Gate for dashboard pages: no session → login; other role → that user's own
 * dashboard. Call in each page (layouts do not re-run on navigation).
 */
export async function requireRole(role: DashboardRole): Promise<ApiUser> {
  const session = await getSession();
  if (session.state === "unavailable") throw new ApiUnavailableError();
  if (session.state === "anonymous") redirect("/auth/login?sesi=diperlukan");
  const home = dashboardFor[session.user.role];
  if (home.role !== role) redirect(home.href);
  return session.user;
}
