"use server";

import { redirect } from "next/navigation";
import type { ApiUser } from "@/lib/server/api";
import { apiRequest } from "@/lib/server/api";
import { clearSession, dashboardFor, setSession } from "@/lib/server/session";
import type { AuthFormState } from "@/lib/auth-state";
import { validateAuth, type AuthMode } from "@/lib/auth-validation";

type AuthResponse = { user: ApiUser; token: string | null };

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/** Indonesian copy for API failures. The API's own messages are English and never shown raw. */
function failureMessage(status: number, apiMessage: string) {
  if (status === 0 || status >= 500) return "Server Learnova sedang tidak dapat dihubungi. Coba lagi beberapa saat lagi.";
  if (status === 429) return "Terlalu banyak percobaan. Coba lagi dalam 15 menit.";
  if (status === 401) return "Email atau kata sandi salah.";
  if (status === 403 && /approval/i.test(apiMessage)) {
    return "Akun instruktur Anda masih menunggu persetujuan admin. Anda bisa masuk setelah disetujui.";
  }
  if (status === 403 && /suspended/i.test(apiMessage)) return "Akun Anda sedang dinonaktifkan. Hubungi admin Learnova.";
  if (status === 403) return "Akun ini tidak dapat masuk saat ini.";
  if (status === 422) return "Data belum valid. Periksa kembali isian Anda.";
  return "Permintaan tidak dapat diproses. Coba lagi.";
}

export async function login(_previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = text(formData, "email").trim();
  const password = text(formData, "password");
  const fieldErrors = validateAuth("login", { email, password });
  if (Object.keys(fieldErrors).length > 0) return { status: "error", fieldErrors, values: { email } };

  const result = await apiRequest<AuthResponse>("/auth/login", {
    method: "POST",
    body: { email, password },
    forwardVisitor: true,
  });
  if (!result.ok || !result.data.token) {
    return { status: "error", message: failureMessage(result.status, result.ok ? "" : result.message), values: { email } };
  }

  await setSession(result.data.token);
  redirect(dashboardFor[result.data.user.role].href);
}

export async function register(mode: AuthMode, _previous: AuthFormState, formData: FormData): Promise<AuthFormState> {
  if (mode !== "register" && mode !== "register-instructor") return { status: "idle" };
  const name = text(formData, "name").trim();
  const email = text(formData, "email").trim();
  const password = text(formData, "password");
  const fieldErrors = validateAuth(mode, { name, email, password });
  if (Object.keys(fieldErrors).length > 0) return { status: "error", fieldErrors, values: { name, email } };

  const result = await apiRequest<AuthResponse>("/auth/register", {
    method: "POST",
    body: { name, email, password, role: mode === "register-instructor" ? "INSTRUCTOR" : "STUDENT" },
    forwardVisitor: true,
  });
  if (!result.ok) {
    if (result.status === 409) {
      return { status: "error", fieldErrors: { email: "Email ini sudah terdaftar. Masuk, atau gunakan email lain." }, values: { name, email } };
    }
    return { status: "error", message: failureMessage(result.status, result.message), values: { name, email } };
  }

  // Instructors are created PENDING and get no token until an admin approves them.
  if (!result.data.token) return { status: "pending-approval", email };

  await setSession(result.data.token);
  redirect(dashboardFor[result.data.user.role].href);
}

export async function logout() {
  await clearSession();
  redirect("/auth/login?keluar=1");
}
