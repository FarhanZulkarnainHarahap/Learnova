"use client";

import { useState } from "react";
import { instructorCourses, type CourseStatus } from "@/data/demo-dashboard";
import { Button } from "../ui/button";
import { DataTable } from "../ui/data-table";
import { EmptyState } from "../ui/empty-state";
import { Segmented } from "../ui/segmented";
import { Icon } from "../ui-icon";
import { CourseStatusBadge, courseStatusLabel } from "./status";

type Filter = CourseStatus | "ALL";

export function LectureCourses() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Filter>("ALL");
  const needle = query.trim().toLocaleLowerCase("id-ID");
  const rows = instructorCourses.filter(
    (course) => (status === "ALL" || course.status === status) && (!needle || course.title.toLocaleLowerCase("id-ID").includes(needle)),
  );
  const count = (value: CourseStatus) => instructorCourses.filter((course) => course.status === value).length;

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <Segmented
          legend="Status kursus"
          hideLegend
          value={status}
          onChange={setStatus}
          options={[
            { value: "ALL", label: "Semua", count: instructorCourses.length },
            ...(["PUBLISHED", "DRAFT", "PENDING"] as const).map((value) => ({ value, label: courseStatusLabel[value], count: count(value) })),
          ]}
        />
        <div className="relative md:w-64">
          <label htmlFor="cari-kursus-studio" className="sr-only">
            Cari judul kursus
          </label>
          <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-subtle" />
          <input
            id="cari-kursus-studio"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari judul kursus"
            className="h-10 w-full rounded-md border border-control bg-surface pr-3 pl-9 text-base text-ink placeholder:text-ink-subtle hover:border-ink-muted md:text-sm"
          />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {rows.length} kursus ditampilkan
      </p>
      <div className="mt-4">
        <DataTable
          caption="Daftar kursus instruktur (data demo)"
          rows={rows}
          rowKey={(row) => row.id}
          columns={[
            { key: "title", header: "Kursus", primary: true, cell: (row) => row.title },
            { key: "status", header: "Status", cell: (row) => <CourseStatusBadge status={row.status} /> },
            { key: "content", header: "Isi", cell: (row) => `${row.modules} modul · ${row.lessons} pelajaran` },
            { key: "students", header: "Siswa", align: "right", cell: (row) => (row.students === null ? "—" : row.students.toLocaleString("id-ID")) },
            { key: "updated", header: "Diperbarui", cell: (row) => row.updated },
          ]}
          empty={
            <EmptyState
              title="Tidak ada kursus yang cocok"
              action={
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuery("");
                    setStatus("ALL");
                  }}
                >
                  Hapus filter
                </Button>
              }
            />
          }
        />
      </div>
    </>
  );
}
