import Link from "next/link";
import type { ReactNode } from "react";
import { personas } from "@/data/demo-dashboard";
import { DashboardNavDrawer } from "./dashboard/dashboard-nav-drawer";
import { Logo } from "./site-header";
import { DemoBadge } from "./ui/badge";
import { Icon, type IconName } from "./ui-icon";

export type Role = "student" | "lecture" | "admin";
type Section = { href: string; label: string; icon: IconName };

export const roles: Record<Role, { title: string; href: string; switchLabel: string; sections: Section[] }> = {
  student: {
    title: "Belajar",
    href: "/dashboard/student",
    switchLabel: "Siswa",
    sections: [
      { href: "#lanjutkan", label: "Lanjutkan belajar", icon: "play" },
      { href: "#kursus-saya", label: "Kursus saya", icon: "book" },
      { href: "#ringkasan", label: "Ringkasan", icon: "chart" },
    ],
  },
  lecture: {
    title: "Studio instruktur",
    href: "/dashboard/lecture",
    switchLabel: "Instruktur",
    sections: [
      { href: "#kursus", label: "Kursus", icon: "book" },
      { href: "#perlu-dilengkapi", label: "Perlu dilengkapi", icon: "list" },
    ],
  },
  admin: {
    title: "Konsol admin",
    href: "/dashboard/admin",
    switchLabel: "Admin",
    sections: [
      { href: "#tindakan", label: "Perlu tindakan", icon: "alert" },
      { href: "#tinjauan", label: "Antrean tinjauan", icon: "shield" },
      { href: "#pembayaran", label: "Pembayaran", icon: "wallet" },
      { href: "#pengguna", label: "Pengguna", icon: "users" },
    ],
  },
};

function NavContent({ role }: { role: Role }) {
  const config = roles[role];
  return (
    <>
      <nav aria-label={`Bagian ${config.title}`}>
        <p className="px-3 text-[0.8125rem] font-semibold text-ink-subtle">Di halaman ini</p>
        <ul className="mt-2 space-y-0.5">
          {config.sections.map((section) => (
            <li key={section.href}>
              <a
                href={section.href}
                className="flex h-10 items-center gap-3 rounded-md px-3 text-sm font-semibold text-ink-muted transition-colors duration-(--dur-fast) hover:bg-surface hover:text-ink"
              >
                <Icon name={section.icon} className="size-4.5" />
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Ganti dashboard demo" className="mt-8">
        <p className="px-3 text-[0.8125rem] font-semibold text-ink-subtle">Lihat demo sebagai</p>
        <ul className="mt-2 space-y-0.5">
          {(Object.keys(roles) as Role[]).map((key) => {
            const current = key === role;
            return (
              <li key={key}>
                <Link
                  href={roles[key].href}
                  aria-current={current ? "page" : undefined}
                  className={`flex h-10 items-center justify-between rounded-md px-3 text-sm font-semibold transition-colors duration-(--dur-fast) ${
                    current ? "bg-surface text-ink shadow-raised" : "text-ink-muted hover:bg-surface hover:text-ink"
                  }`}
                >
                  {roles[key].switchLabel}
                  {current && <Icon name="check" className="size-4 text-primary" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

export function DashboardShell({ role, children }: { role: Role; children: ReactNode }) {
  const config = roles[role];
  const persona = personas[role];

  return (
    <div className="min-h-dvh bg-desk lg:grid lg:grid-cols-[16rem_1fr]">
      <div className="hidden border-r border-line bg-surface-sunken lg:block">
      <aside className="sticky top-0 flex h-dvh flex-col overflow-y-auto px-3 py-5">
        <div className="px-2">
          <Logo />
        </div>
        <div className="mt-8 flex-1">
          <NavContent role={role} />
        </div>
        <Link href="/" className="mt-6 flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-ink-muted hover:bg-surface hover:text-ink">
          <Icon name="arrow-left" className="size-4" /> Kembali ke beranda
        </Link>
      </aside>
      </div>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-line bg-desk/95">
          <div className="mx-auto flex h-16 max-w-dash items-center gap-3 px-5 sm:px-8">
            <DashboardNavDrawer title={config.title}>
              <NavContent role={role} />
              <Link href="/" className="mt-8 flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-ink-muted hover:bg-surface hover:text-ink">
                <Icon name="arrow-left" className="size-4" /> Kembali ke beranda
              </Link>
            </DashboardNavDrawer>
            <p className="truncate text-base font-bold text-ink">{config.title}</p>
            <DemoBadge />
            <div className="ml-auto flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-ink">{persona.name}</p>
                <p className="text-[0.8125rem] text-ink-subtle">{persona.role} · persona demo</p>
              </div>
              <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-primary-soft text-[0.8125rem] font-bold text-primary-ink">
                {persona.initials}
              </span>
            </div>
          </div>
        </header>
        <main id="konten" className="mx-auto max-w-dash px-5 pt-8 pb-16 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

/** Page heading for dashboards: Jakarta, fixed size, one per page. */
export function DashboardHeading({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0">
        <h1 className="text-[1.625rem] leading-tight font-bold tracking-[-0.02em] text-ink">{title}</h1>
        {children && <div className="mt-2 max-w-2xl text-ink-muted">{children}</div>}
      </div>
      {action}
    </div>
  );
}
