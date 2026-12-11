"use client";

import { useId } from "react";

export type SegmentOption<T extends string> = { value: T; label: string; count?: number };

/**
 * A native radio group styled as a segmented control. Native radios give
 * arrow-key movement and a single tab stop without custom key handling.
 */
export function Segmented<T extends string>({
  legend,
  options,
  value,
  onChange,
  hideLegend = false,
}: {
  legend: string;
  options: SegmentOption<T>[];
  value: T;
  onChange: (next: T) => void;
  hideLegend?: boolean;
}) {
  const name = useId();

  return (
    <fieldset className="min-w-0">
      <legend className={hideLegend ? "sr-only" : "mb-2 text-sm font-semibold text-ink-muted"}>{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const id = `${name}-${option.value}`;
          return (
            <div key={option.value}>
              <input
                id={id}
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className="press inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-sm font-semibold text-ink-muted hover:border-control hover:text-ink peer-checked:border-primary peer-checked:bg-primary-soft peer-checked:text-primary-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
              >
                {option.label}
                {option.count !== undefined && <span className="tabular text-[0.8125rem] font-medium opacity-80">{option.count}</span>}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
