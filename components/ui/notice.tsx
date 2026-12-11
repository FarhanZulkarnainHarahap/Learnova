import type { ReactNode } from "react";
import { Icon, type IconName } from "../ui-icon";

type Tone = "info" | "warning" | "danger" | "success";

const tones: Record<Tone, { box: string; icon: IconName }> = {
  info: { box: "border-primary/25 bg-primary-soft text-primary-ink", icon: "info" },
  warning: { box: "border-warning/30 bg-warning-soft text-warning", icon: "alert" },
  danger: { box: "border-danger/30 bg-danger-soft text-danger", icon: "alert" },
  success: { box: "border-success/30 bg-success-soft text-success", icon: "circle-check" },
};

/** Inline message. Pass `live` when it appears in response to an action. */
export function Notice({
  tone = "info",
  title,
  children,
  live,
  className = "",
}: {
  tone?: Tone;
  title?: string;
  children: ReactNode;
  live?: "status" | "alert";
  className?: string;
}) {
  const style = tones[tone];
  return (
    <div role={live} className={`flex gap-3 rounded-md border px-4 py-3 text-sm leading-6 ${style.box} ${className}`}>
      <Icon name={style.icon} className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0">
        {title && <p className="font-bold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}

/** A visible reason next to a control whose backend does not exist yet. */
export function UnavailableNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-start gap-1.5 text-[0.8125rem] leading-5 text-ink-subtle ${className}`}>
      <Icon name="info" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
