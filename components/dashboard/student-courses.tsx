"use client";

import { useState } from "react";
import { enrollments, type EnrollmentState } from "@/data/demo-dashboard";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Segmented } from "../ui/segmented";

type Filter = EnrollmentState | "semua";

export function StudentCourses() {
  const [filter, setFilter] = useState<Filter>("semua");
  const rows = enrollments.filter((item) => filter === "semua" || item.state === filter);
  const count = (state: EnrollmentState) => enrollments.filter((item) => item.state === state).length;

  return (
    <>
      <Segmented
        legend="Tampilkan kursus"
        hideLegend
        value={filter}
        onChange={setFilter}
        options={[
          { value: "semua", label: "Semua", count: enrollments.length },
          { value: "berjalan", label: "Berjalan", count: count("berjalan") },
          { value: "selesai", label: "Selesai", count: count("selesai") },
        ]}
      />
      <p className="sr-only" aria-live="polite">
        {rows.length} kursus ditampilkan
      </p>
      <ul className="mt-4 divide-y divide-line">
        {rows.map((item) => (
          <li key={item.slug} data-enrollment={item.state} className="py-4">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
              <div className="min-w-0">
                <p className="text-[0.8125rem] font-semibold text-ink-subtle">{item.category}</p>
                <h3 className="mt-0.5 font-semibold text-ink">{item.title}</h3>
              </div>
              {item.state === "selesai" ? (
                <Badge tone="success" dot>
                  Selesai
                </Badge>
              ) : (
                <span className="text-[0.8125rem] text-ink-subtle">{item.lastActivity}</span>
              )}
            </div>
            <Progress className="mt-3" value={item.progress} label={`Progres ${item.title}`} />
            <p className="mt-2 text-sm text-ink-muted">
              {item.state === "selesai" ? item.lastActivity : `Berikutnya: ${item.nextLesson} · ${item.nextLessonMinutes} mnt`}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
