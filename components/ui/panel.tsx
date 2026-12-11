import type { ReactNode } from "react";

/** A bordered surface. Panels never nest inside panels. */
export function Panel({
  id,
  title,
  description,
  action,
  children,
  className = "",
  headingLevel = 2,
}: {
  id?: string;
  title?: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const headingId = id ? `${id}-judul` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={`rounded-lg border border-line bg-surface p-5 shadow-raised sm:p-6 ${className}`}
    >
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            {title && (
              <Heading id={headingId} className="text-lg font-bold tracking-[-0.01em] text-ink">
                {title}
              </Heading>
            )}
            {description && <p className="mt-1 text-sm text-ink-muted">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
