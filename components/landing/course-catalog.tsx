"use client";

import { useMemo, useState } from "react";
import { categories, courses, filterCourses, formatDuration, type CourseCategory } from "@/data/courses";
import { RATE_NOTE } from "@/lib/currency";
import { CurrencySelect } from "../currency/currency-select";
import { useCurrency } from "../currency/currency-store";
import { Price } from "../currency/price";
import { Button } from "../ui/button";
import { EmptyState } from "../ui/empty-state";
import { Segmented } from "../ui/segmented";
import { Icon } from "../ui-icon";

type Filter = CourseCategory | "Semua";

const glyphTone: Record<CourseCategory, string> = {
  Pengembangan: "bg-primary-soft text-primary-ink",
  Desain: "bg-[#e3f4f8] text-accent-ink",
  Data: "bg-success-soft text-success",
  Bisnis: "bg-surface-sunken text-ink-muted",
  Pemasaran: "bg-warning-soft text-warning",
};

export function CourseCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("Semua");
  const [currency] = useCurrency();

  const results = useMemo(() => filterCourses(courses, query, category), [query, category]);
  const options = useMemo(
    () => [
      { value: "Semua" as Filter, label: "Semua", count: filterCourses(courses, query, "Semua").length },
      ...categories.map((value) => ({ value: value as Filter, label: value, count: filterCourses(courses, query, value).length })),
    ],
    [query],
  );

  const reset = () => {
    setQuery("");
    setCategory("Semua");
  };

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-14">
      <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <div>
          <label htmlFor="cari-kursus" className="text-sm font-semibold text-ink">
            Cari kursus
          </label>
          <div className="relative mt-2">
            <Icon name="search" className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-ink-subtle" />
            <input
              id="cari-kursus"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Judul, topik, atau instruktur"
              autoComplete="off"
              aria-describedby="cari-kursus-bantuan"
              className="h-12 w-full rounded-md border border-control bg-surface pr-3 pl-10 text-base text-ink placeholder:text-ink-subtle hover:border-ink-muted"
            />
          </div>
          <p id="cari-kursus-bantuan" className="mt-2 text-[0.8125rem] leading-5 text-ink-subtle">
            Pencarian berjalan di browser atas 6 kursus contoh, bukan pencarian database.
          </p>
        </div>
        <Segmented legend="Kategori" options={options} value={category} onChange={setCategory} />
        <div className="border-t border-line pt-6">
          <CurrencySelect id="mata-uang-katalog" />
          <p className="mt-2 text-[0.8125rem] leading-5 text-ink-subtle">{currency === "IDR" ? "Harga resmi dalam Rupiah." : RATE_NOTE}</p>
        </div>
      </div>

      <div className="min-w-0">
        <p aria-live="polite" className="border-b border-line pb-3 text-sm font-semibold text-ink-muted">
          {results.length} kursus{category !== "Semua" ? ` · ${category}` : ""}
          {query.trim() ? ` · “${query.trim()}”` : ""}
        </p>

        {results.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              title="Tidak ada kursus yang cocok"
              action={
                <Button variant="secondary" onClick={reset}>
                  Hapus filter
                </Button>
              }
            >
              Coba kata kunci lain, misalnya “desain” atau “python”, atau tampilkan semua kategori.
            </EmptyState>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {results.map((course) => (
              <li key={course.slug} className="grid gap-4 py-7 sm:grid-cols-[4.5rem_1fr] md:grid-cols-[4.5rem_1fr_auto] md:gap-6">
                <span aria-hidden="true" className={`grid size-14 place-items-center rounded-lg sm:size-[4.5rem] ${glyphTone[course.category]}`}>
                  <Icon name={course.icon} className="size-7" />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.8125rem] font-semibold text-ink-subtle">
                    {course.category} · {course.level}
                  </p>
                  <h3 className="mt-1 font-display text-2xl leading-tight font-medium tracking-[-0.01em] text-ink">{course.title}</h3>
                  <p className="mt-2 max-w-prose-learn text-[0.9375rem] leading-relaxed text-ink-muted">{course.summary}</p>
                  <p className="mt-3 text-sm text-ink-muted">
                    Instruktur: <span className="font-semibold text-ink">{course.instructor}</span>
                  </p>
                </div>
                <dl className="grid grid-cols-3 gap-3 text-sm sm:col-start-2 md:col-start-auto md:flex md:flex-col md:items-end md:gap-1.5 md:text-right">
                  <div>
                    <dt className="sr-only">Harga</dt>
                    <dd className="text-lg font-bold text-ink">
                      <Price idr={course.priceIdr} />
                    </dd>
                  </div>
                  <div>
                    <dt className="sr-only">Isi</dt>
                    <dd className="tabular text-ink-muted">
                      {course.modules} modul · {course.lessons} pelajaran
                    </dd>
                  </div>
                  <div>
                    <dt className="sr-only">Durasi</dt>
                    <dd className="tabular text-ink-muted">{formatDuration(course.durationMinutes)}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
