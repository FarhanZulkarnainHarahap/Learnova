import { Icon } from "../ui-icon";
import { HeroPreviewMotion } from "./hero-preview-motion";

const lessons = [
  { title: "Struktur folder App Router", minutes: 9, state: "done" },
  { title: "Layout bersama dan navigasi", minutes: 11, state: "done" },
  { title: "Routing dinamis dengan params", minutes: 12, state: "current" },
  { title: "Mengambil data di Server Component", minutes: 14, state: "next" },
  { title: "Status loading dan error", minutes: 8, state: "next" },
] as const;

/**
 * A static picture of the learning screen, built in HTML so it stays sharp
 * and honest. It contains no controls: nothing in it is clickable.
 */
export function HeroPreview() {
  return (
    <HeroPreviewMotion>
      <div
        role="img"
        aria-label="Contoh tampilan halaman belajar Learnova: kursus Pengembangan Web Modern, modul 3 Routing dan data, progres 68 persen, pelajaran saat ini Routing dinamis dengan params."
        className="rounded-xl border border-line bg-surface shadow-float"
      >
        <div aria-hidden="true">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
            <span className="text-[0.8125rem] font-semibold text-ink-subtle">Contoh tampilan · data demo</span>
            <span className="flex gap-1.5">
              <span className="size-2 rounded-full bg-line-strong" />
              <span className="size-2 rounded-full bg-line-strong" />
              <span className="size-2 rounded-full bg-line-strong" />
            </span>
          </div>

          <div className="px-5 pt-5 sm:px-6">
            <p className="text-[0.8125rem] font-semibold text-primary-strong">Pengembangan · Modul 3 dari 8</p>
            <p className="mt-1 font-display text-2xl leading-tight font-medium tracking-[-0.01em] text-ink">Routing dan data</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-sm bg-surface-sunken">
                <div data-hero-fill className="h-full origin-left rounded-sm bg-linear-to-r from-primary to-accent" style={{ transform: "scaleX(0.68)" }} />
              </div>
              <span className="tabular text-sm font-semibold text-ink">68%</span>
            </div>
          </div>

          <ol className="mt-4 px-3 pb-3 sm:px-4">
            {lessons.map((lesson, index) => (
              <li
                key={lesson.title}
                data-hero-row
                className={`flex items-center gap-3 rounded-md px-2 py-2.5 sm:px-3 ${lesson.state === "current" ? "bg-primary-soft" : ""}`}
              >
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-full text-[0.75rem] font-bold ${
                    lesson.state === "done"
                      ? "bg-success-soft text-success"
                      : lesson.state === "current"
                        ? "bg-accent-ink text-white"
                        : "border border-line-strong text-ink-subtle"
                  }`}
                >
                  {lesson.state === "done" ? <Icon name="check" className="size-3.5" /> : lesson.state === "current" ? <Icon name="play" className="size-3 fill-current" /> : index + 1}
                </span>
                <span className={`min-w-0 flex-1 truncate text-sm ${lesson.state === "current" ? "font-semibold text-primary-ink" : lesson.state === "done" ? "text-ink-muted" : "text-ink"}`}>
                  {lesson.title}
                </span>
                <span className="tabular text-[0.8125rem] text-ink-subtle">{lesson.minutes} mnt</span>
              </li>
            ))}
          </ol>

          <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="text-[0.8125rem] text-ink-subtle">Lanjutkan dari</p>
              <p className="truncate text-sm font-semibold text-ink">Routing dinamis dengan params</p>
            </div>
            <span className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-primary px-3.5 text-sm font-semibold text-white">
              Lanjutkan <Icon name="arrow" className="size-4" />
            </span>
          </div>
        </div>
      </div>
    </HeroPreviewMotion>
  );
}
