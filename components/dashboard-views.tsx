import {
  enrollments,
  instructorCourses,
  payments,
  pendingCourses,
  pendingInstructors,
  studentSummary,
  teachingTasks,
  upcomingLessons,
} from "@/data/demo-dashboard";
import { AdminPayments } from "./dashboard/admin-payments";
import { AdminUsers } from "./dashboard/admin-users";
import { LectureCourses } from "./dashboard/lecture-courses";
import { StudentCourses } from "./dashboard/student-courses";
import { DashboardHeading, DashboardShell, firstName, type ShellUser } from "./dashboard-shell";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { DataTable } from "./ui/data-table";
import { Notice, UnavailableNote } from "./ui/notice";
import { Panel } from "./ui/panel";
import { Progress } from "./ui/progress";
import { Tabs } from "./ui/tabs";
import { Icon } from "./ui-icon";

function DemoIntro({ children }: { children: React.ReactNode }) {
  return (
    <Notice tone="warning" title="Isi dashboard masih contoh" className="mb-8">
      {children}
    </Notice>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="tabular mt-1 text-2xl font-bold tracking-[-0.02em] text-ink">{value}</dd>
    </div>
  );
}

/* ---------------- Student ---------------- */

export function StudentDashboardPage({ user }: { user: ShellUser }) {
  const current = enrollments.find((item) => item.state === "berjalan");
  const active = enrollments.filter((item) => item.state === "berjalan").length;
  const hours = Math.floor(studentSummary.minutesThisWeek / 60);
  const minutes = studentSummary.minutesThisWeek % 60;

  return (
    <DashboardShell role="student" user={user}>
      <DemoIntro>Anda masuk sebagai {user.name}. Kursus dan progres di bawah masih contoh, karena API belum menyediakan data pendaftaran kursus dan progres.</DemoIntro>
      <DashboardHeading title={`Halo, ${firstName(user.name)}`}>
        <p>
          Ada {active} kursus yang sedang berjalan. Mulai dari pelajaran berikutnya di bawah ini.
        </p>
      </DashboardHeading>

      {current && (
        <section id="lanjutkan" aria-labelledby="lanjutkan-judul" className="mt-8 grid overflow-hidden rounded-lg border border-line bg-surface shadow-raised lg:grid-cols-[1.4fr_1fr]">
          <div className="p-6 sm:p-8">
            <h2 id="lanjutkan-judul" className="text-[0.8125rem] font-semibold text-primary-strong">
              Lanjutkan belajar · {current.module}
            </h2>
            <p className="mt-2 text-[1.375rem] leading-snug font-bold tracking-[-0.015em] text-ink">{current.title}</p>
            <Progress className="mt-5 max-w-md" value={current.progress} label={`Progres ${current.title}`} />
            <div className="mt-6 rounded-md bg-primary-soft px-4 py-3">
              <p className="text-[0.8125rem] font-semibold text-primary-ink">Pelajaran berikutnya</p>
              <p className="mt-0.5 font-semibold text-ink">
                {current.nextLesson} <span className="font-normal text-ink-muted">· {current.nextLessonMinutes} menit</span>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Button size="lg" disabled aria-describedby="lanjutkan-catatan">
                <Icon name="play" className="size-4 fill-current" /> Lanjutkan pelajaran
              </Button>
              <span id="lanjutkan-catatan">
                <UnavailableNote>Pemutar pelajaran belum tersedia di versi pratinjau.</UnavailableNote>
              </span>
            </div>
          </div>
          <div className="border-t border-line bg-desk/60 p-6 sm:p-8 lg:border-t-0 lg:border-l">
            <h3 className="text-sm font-semibold text-ink-muted">Urutan di modul ini</h3>
            <ol className="mt-3 space-y-3">
              {upcomingLessons.map((lesson, index) => (
                <li key={lesson.title} className="flex items-start gap-3">
                  <span className={`tabular mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[0.75rem] font-bold ${index === 0 ? "bg-accent-ink text-white" : "border border-line-strong text-ink-subtle"}`}>
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-sm text-ink">{lesson.title}</span>
                  <span className="tabular text-[0.8125rem] text-ink-subtle">{lesson.minutes} mnt</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_20rem]">
        <Panel id="kursus-saya" title="Kursus saya" description="Filter berjalan di browser atas daftar contoh.">
          <StudentCourses />
        </Panel>
        <div className="space-y-6">
          <Panel id="ringkasan" title="Ringkasan">
            <dl className="grid grid-cols-2 gap-5 xl:grid-cols-1">
              <Stat label="Kursus berjalan" value={String(active)} />
              <Stat label="Pelajaran selesai" value={String(studentSummary.lessonsDone)} />
              <Stat label="Waktu belajar minggu ini" value={`${hours} j ${minutes} m`} />
            </dl>
          </Panel>
          <UnavailableNote>Sedang disiapkan: kuis, sertifikat, riwayat pembayaran, dan wishlist.</UnavailableNote>
        </div>
      </div>
    </DashboardShell>
  );
}

/* ---------------- Instructor ---------------- */

export function LectureDashboardPage({ user }: { user: ShellUser }) {
  const count = (status: string) => instructorCourses.filter((course) => course.status === status).length;
  const students = instructorCourses.reduce((sum, course) => sum + (course.students ?? 0), 0);

  return (
    <DashboardShell role="lecture" user={user}>
      <DemoIntro>Anda masuk sebagai {user.name}. Kursus, jumlah siswa, dan tanggal di bawah masih contoh; mengelola kursus belum tersedia di API.</DemoIntro>
      <DashboardHeading
        title="Studio instruktur"
        action={
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <Button disabled aria-describedby="buat-kursus-catatan">
              <Icon name="pen" className="size-4" /> Buat kursus
            </Button>
            <span id="buat-kursus-catatan">
              <UnavailableNote>Pembuat kursus belum tersedia di pratinjau.</UnavailableNote>
            </span>
          </div>
        }
      >
        <p>Kelola status kursus Anda dan lihat apa yang masih perlu dilengkapi sebelum diajukan.</p>
      </DashboardHeading>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 rounded-lg border border-line bg-surface p-5 shadow-raised sm:p-6 md:grid-cols-4 md:divide-x md:divide-line [&>div]:md:px-6 [&>div:first-child]:md:pl-0">
        <Stat label="Terbit" value={String(count("PUBLISHED"))} />
        <Stat label="Menunggu tinjauan" value={String(count("PENDING"))} />
        <Stat label="Draf" value={String(count("DRAFT"))} />
        <Stat label="Siswa di kursus terbit" value={students.toLocaleString("id-ID")} />
      </dl>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_20rem]">
        <Panel id="kursus" title="Kursus" description="Cari dan filter berjalan di browser atas daftar contoh.">
          <LectureCourses />
        </Panel>
        <Panel id="perlu-dilengkapi" title="Perlu dilengkapi">
          <ul className="space-y-4">
            {teachingTasks.map((item) => (
              <li key={item.course} className="flex gap-3">
                <Icon name={item.tone === "warning" ? "alert" : "clock"} className={`mt-0.5 size-4.5 shrink-0 ${item.tone === "warning" ? "text-warning" : "text-primary-strong"}`} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{item.course}</p>
                  <p className="mt-0.5 text-sm text-ink-muted">{item.task}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </DashboardShell>
  );
}

/* ---------------- Admin ---------------- */

export function AdminDashboardPage({ user }: { user: ShellUser }) {
  const pendingPayments = payments.filter((payment) => payment.status === "PENDING").length;
  const actions = [
    { count: pendingInstructors.length, text: "instruktur menunggu persetujuan", href: "#tinjauan", icon: "users" as const },
    { count: pendingCourses.length, text: "kursus menunggu tinjauan", href: "#tinjauan", icon: "book" as const },
    { count: pendingPayments, text: "pembayaran masih menunggu verifikasi", href: "#pembayaran", icon: "wallet" as const },
  ];

  return (
    <DashboardShell role="admin" user={user}>
      <DemoIntro>Anda masuk sebagai admin {user.name}. Nama, email, dan transaksi di bawah fiktif; API belum menyediakan data admin maupun aksi moderasi.</DemoIntro>
      <DashboardHeading title="Konsol admin">
        <p>Antrean yang menunggu keputusan ada di atas; data transaksi dan pengguna di bawahnya.</p>
      </DashboardHeading>

      <section id="tindakan" aria-labelledby="tindakan-judul" className="mt-8">
        <h2 id="tindakan-judul" className="sr-only">
          Perlu tindakan
        </h2>
        <ul className="grid gap-3 md:grid-cols-3">
          {actions.map((action) => (
            <li key={action.text}>
              <a
                href={action.href}
                className="group flex h-full items-center gap-4 rounded-lg border border-line bg-surface p-4 shadow-raised transition-colors duration-(--dur-fast) hover:border-control"
              >
                <span className="tabular grid size-11 shrink-0 place-items-center rounded-md bg-warning-soft text-lg font-bold text-warning">{action.count}</span>
                <span className="min-w-0 flex-1 text-sm font-semibold text-ink">{action.text}</span>
                <Icon name="arrow" className="size-4 text-ink-subtle transition-transform duration-(--dur-base) group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Panel id="tinjauan" title="Antrean tinjauan" className="mt-6">
        <UnavailableNote className="mb-4">Setujui dan tolak belum tersedia: API belum punya endpoint moderasi, jadi tidak ada tombol aksi di sini.</UnavailableNote>
        <Tabs
          label="Jenis tinjauan"
          tabs={[
            {
              id: "instruktur",
              label: "Instruktur",
              count: pendingInstructors.length,
              panel: (
                <DataTable
                  caption="Instruktur menunggu persetujuan (data demo)"
                  rows={pendingInstructors}
                  rowKey={(row) => row.id}
                  columns={[
                    { key: "name", header: "Nama", primary: true, cell: (row) => row.name },
                    { key: "email", header: "Email", cell: (row) => row.email },
                    { key: "registered", header: "Mendaftar", cell: (row) => row.registered },
                    { key: "status", header: "Status", cell: () => <Badge tone="warning" dot>Menunggu persetujuan</Badge> },
                  ]}
                  empty={null}
                />
              ),
            },
            {
              id: "kursus",
              label: "Kursus",
              count: pendingCourses.length,
              panel: (
                <DataTable
                  caption="Kursus menunggu tinjauan (data demo)"
                  rows={pendingCourses}
                  rowKey={(row) => row.id}
                  columns={[
                    { key: "title", header: "Kursus", primary: true, cell: (row) => row.title },
                    { key: "instructor", header: "Instruktur", cell: (row) => row.instructor },
                    { key: "lessons", header: "Pelajaran", align: "right", cell: (row) => row.lessons },
                    { key: "submitted", header: "Diajukan", cell: (row) => row.submitted },
                  ]}
                  empty={null}
                />
              ),
            },
          ]}
        />
      </Panel>

      <Panel
        id="pembayaran"
        title="Pembayaran"
        description="Status mengikuti verifikasi server ke Midtrans. Refund sebagian tetap memberi akses; refund penuh mencabut akses dari pembelian itu."
        className="mt-6"
      >
        <AdminPayments />
      </Panel>

      <Panel id="pengguna" title="Pengguna" className="mt-6">
        <AdminUsers />
      </Panel>
    </DashboardShell>
  );
}
