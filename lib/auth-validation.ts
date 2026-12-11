/**
 * Checks that mirror the API's Zod schemas in
 * Learnova-Api src/controllers/auth.controller.ts. They only help the user
 * before submit and run again in the Server Action; the API remains the authority.
 */
export type AuthMode = "login" | "register" | "register-instructor";
export type AuthField = "name" | "email" | "password";
export type AuthValues = { name?: string; email: string; password: string };
export type AuthErrors = Partial<Record<AuthField, string>>;

export const AUTH_MODES: AuthMode[] = ["login", "register", "register-instructor"];

// Same practical shape Zod's email() accepts: one @, a dot in the domain, no spaces.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isAuthMode(value: string): value is AuthMode {
  return (AUTH_MODES as string[]).includes(value);
}

export function validateAuth(mode: AuthMode, values: AuthValues): AuthErrors {
  const errors: AuthErrors = {};
  const email = values.email.trim();

  if (mode !== "login") {
    const name = (values.name ?? "").trim();
    if (!name) errors.name = "Masukkan nama lengkap.";
    else if (name.length < 2) errors.name = "Nama minimal 2 karakter.";
    else if (name.length > 100) errors.name = "Nama maksimal 100 karakter.";
  }

  if (!email) errors.email = "Masukkan alamat email.";
  else if (email.length > 254 || !EMAIL.test(email)) errors.email = "Format email belum benar, contoh: nama@email.com.";

  if (!values.password) {
    errors.password = "Masukkan kata sandi.";
  } else if (mode !== "login") {
    if (values.password.length < 8) errors.password = "Kata sandi minimal 8 karakter.";
    else if (new TextEncoder().encode(values.password).length > 72) {
      errors.password = "Kata sandi terlalu panjang (maksimal 72 byte; huruf beraksen dihitung 2 byte).";
    }
  } else if (values.password.length > 1024) {
    errors.password = "Kata sandi terlalu panjang.";
  }

  return errors;
}
