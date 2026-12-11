"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { login, register } from "@/app/auth/actions";
import { initialAuthState } from "@/lib/auth-state";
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

const FIELD_ORDER: AuthField[] = ["name", "email", "password"];

/**
 * Checks fields in the browser first (instant feedback, no request), then
 * submits to a Server Action that validates again, calls the Learnova API and
 * stores the session in an httpOnly cookie. Works without JavaScript too.
 */
export function AuthForm({ mode }: { mode: AuthMode }) {
  const action = mode === "login" ? login : register.bind(null, mode);
  const [state, formAction, pending] = useActionState(action, initialAuthState);
  const [clientErrors, setClientErrors] = useState<AuthErrors | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const isLogin = mode === "login";

  const serverErrors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const errors = clientErrors ?? serverErrors;
  const values = state.status === "error" ? state.values : undefined;

  const focusFirstInvalid = (next: AuthErrors) => {
    const first = FIELD_ORDER.find((field) => next[field]);
    const target = { name: nameRef, email: emailRef, password: passwordRef };
    if (first) target[first].current?.focus();
    return Boolean(first);
  };

  // After the server answers: move focus to the first invalid field, or to the message.
  useEffect(() => {
    if (state.status === "idle") return;
    if (state.status === "error" && state.fieldErrors && focusFirstInvalid(state.fieldErrors)) return;
    messageRef.current?.focus();
  }, [state]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const data = new FormData(event.currentTarget);
    const next = validateAuth(mode, {
      name: isLogin ? undefined : String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
    });
    if (focusFirstInvalid(next)) {
      event.preventDefault();
      setClientErrors(next);
      return;
    }
    setClientErrors(null);
  };

  const clearError = (field: AuthField) => {
    if (errors[field]) setClientErrors({ ...errors, [field]: undefined });
  };

  if (state.status === "pending-approval") {
    return (
      <div ref={messageRef} tabIndex={-1} className="outline-none">
        <Notice tone="success" title="Pendaftaran instruktur terkirim">
          Akun untuk <span className="font-semibold">{state.email}</span> sudah dibuat dan menunggu persetujuan admin. Anda belum bisa
          masuk sampai akun disetujui.
        </Notice>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate onSubmit={onSubmit} aria-busy={pending} className="space-y-5">
      {!isLogin && (
        <Field
          key={`name-${values?.name ?? ""}`}
          id="nama"
          name="name"
          label="Nama lengkap"
          autoComplete="name"
          defaultValue={values?.name}
          inputRef={nameRef}
          error={errors.name}
          hint="2–100 karakter, seperti yang ingin ditampilkan."
          onChange={() => clearError("name")}
        />
      )}
      <Field
        key={`email-${values?.email ?? ""}`}
        id="email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        inputMode="email"
        spellCheck={false}
        placeholder="nama@email.com"
        defaultValue={values?.email}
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

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Memproses…" : submitLabel[mode]}
      </Button>

      <div ref={messageRef} tabIndex={-1} id="status-formulir" aria-live="polite" className="outline-none">
        {state.status === "error" && state.message && (
          <Notice tone="danger" title={isLogin ? "Belum bisa masuk" : "Pendaftaran belum berhasil"}>
            {state.message}
          </Notice>
        )}
      </div>
    </form>
  );
}
