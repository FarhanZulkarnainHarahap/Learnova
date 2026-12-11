/** Progress bar with a programmatic value and the percentage as visible text. */
export function Progress({
  value,
  label,
  showValue = true,
  className = "",
}: {
  value: number;
  label: string;
  showValue?: boolean;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        aria-valuetext={`${clamped}% selesai`}
        className="h-1.5 flex-1 overflow-hidden rounded-sm bg-surface-sunken"
      >
        <div
          data-progress-fill
          className="h-full origin-left rounded-sm bg-linear-to-r from-primary to-accent"
          style={{ transform: `scaleX(${clamped / 100})` }}
        />
      </div>
      {showValue && <span className="tabular w-10 text-right text-sm font-semibold text-ink">{clamped}%</span>}
    </div>
  );
}
