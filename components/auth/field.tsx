import type { InputHTMLAttributes, ReactNode, Ref } from "react";

export const inputClass =
  "h-12 w-full rounded-md border bg-surface px-3.5 text-base text-ink placeholder:text-ink-subtle transition-colors duration-(--dur-fast) hover:border-ink-muted aria-invalid:border-danger aria-invalid:hover:border-danger border-control";

/** Labelled input with optional hint and an error wired via aria-describedby. */
export function Field({
  id,
  label,
  hint,
  error,
  inputRef,
  trailing,
  ...input
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  inputRef?: Ref<HTMLInputElement>;
  trailing?: ReactNode;
} & InputHTMLAttributes<HTMLInputElement>) {
  const hintId = hint ? `${id}-bantuan` : undefined;
  const errorId = error ? `${id}-galat` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          ref={inputRef}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${inputClass} ${trailing ? "pr-12" : ""}`}
          {...input}
        />
        {trailing}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm font-medium text-danger">
          {error}
        </p>
      )}
      {hint && (
        <p id={hintId} className="mt-2 text-[0.8125rem] leading-5 text-ink-subtle">
          {hint}
        </p>
      )}
    </div>
  );
}
