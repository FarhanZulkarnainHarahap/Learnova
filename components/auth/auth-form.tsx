"use client";

import { useRef, useState, type FormEvent } from "react";
import { validateAuth, type AuthErrors, type AuthField, type AuthMode } from "@/lib/auth-validation";
import { Button } from "../ui/button";
import { Notice } from "../ui/notice";
import { Icon } from "../ui-icon";
import { Field } from "./field";

const submitLabel: Record<AuthMode, string> = {
  login: "Masuk",
  register: "Buat akun siswa",
  "register-instructor": "Kirim pendaftaran instruktur",
};

/**
 * Validates locally and never sends anything: the web app is not connected to
 * the Learnova API yet (token storage and CSRF are undecided, see SECURITY.md).
 * After a valid submit it says so plainly instead of pretending to succeed.
 */
export function AuthForm({ mode }: { mode: AuthMode }) {
  const [errors, setErrors] = useState<AuthErrors>({});
  const [checked, setChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const isLogin = mode === "login";

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = validateAuth(mode, {
      name: isLogin ? undefined : String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
    });
    setErrors(next);
    const order: AuthField[] = ["name", "email", "password"];
    const first = order.find((field) => next[field]);
    setChecked(!first);
    const target = { name: nameRef, email: emailRef, password: passwordRef };
    if (first) target[first].current?.focus();
  };

  const clearError = (field: AuthField) => {
    setChecked(false);
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  return (
    <form method="post" noValidate onSubmit={onSubmit} className="space-y-5">
      {!isLogin && (
        <Field
          id="nama"
          name="name"
          label="Nama lengkap"
          autoComplete="name"
          inputRef={nameRef}
          error={errors.name}
          hint="2–100 karakter, seperti yang ingin ditampilkan."
          onChange={() => clearError("name")}
        />
      )}
      <Field
        id="email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        inputMode="email"
        spellCheck={false}
        placeholder="nama@email.com"
        inputRef={emailRef}
        error={errors.email}
        onChange={() => clearError("email")}
      />
      <Field
        id="kata-sandi"
        name="password"
        type={showPassword ? "text" : "password"}
        label="Kata sandi"
        autoComplete={isLogin ? "current-password" : "new-password"}
        inputRef={passwordRef}
        error={errors.password}
        hint={isLogin ? undefined : "Minimal 8 karakter, maksimal 72 byte."}
        onChange={() => clearError("password")}
        trailing={
          <button
            type="button"
            aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            aria-pressed={showPassword}
            aria-controls="kata-sandi"
            onClick={() => setShowPassword((value) => !value)}
            className="press absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 place-items-center rounded-md text-ink-muted hover:bg-surface-sunken hover:text-ink"
          >
            <Icon name={showPassword ? "eye-off" : "eye"} className="size-5" />
          </button>
        }
      />

      <Button type="submit" size="lg" className="w-full">
        {submitLabel[mode]}
      </Button>

      <div id="status-formulir" aria-live="polite">
        {checked && (
          <Notice tone="info" title="Data sudah lengkap, tetapi tidak dikirim">
            {isLogin
              ? "Fitur masuk belum terhubung ke server di versi pratinjau ini. Tidak ada data yang dikirim atau disimpan."
              : "Pendaftaran belum terhubung ke server di versi pratinjau ini. Tidak ada akun yang dibuat dan tidak ada data yang dikirim."}
          </Notice>
        )}
      </div>
    </form>
  );
}
