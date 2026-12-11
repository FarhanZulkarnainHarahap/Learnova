import Link from "next/link";
import type { ReactNode } from "react";
import { logout } from "@/app/auth/actions";
import { DashboardNavDrawer } from "./dashboard/dashboard-nav-drawer";
import { Logo } from "./site-header";
import { DemoBadge } from "./ui/badge";
import { Icon, type IconName } from "./ui-icon";

export type Role = "student" | "lecture" | "admin";

/** The signed-in user as verified by the API; only what the shell displays. */
export type ShellUser = { name: string; email: string };

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] ?? name;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : "")).toUpperCase();
}
type Section = { href: string; label: string; icon: IconName };

export const roles: Record<Role, { title: string; label: string; sections: Section[] }> = {
  student: {
    title: "Belajar",
    label: "Siswa",
    sections: [
      { href: "#lanjutkan", label: "Lanjutkan belajar", icon: "play" },
      { href: "#kursus-saya", label: "Kursus saya", icon: "book" },
      { href: "#ringkasan", label: "Ringkasan", icon: "chart" },
    ],
  },
  lecture: {
    title: "Studio instruktur",
    label: "Instruktur",
    sections: [
      { href: "#kursus", label: "Kursus", icon: "book" },
      { href: "#perlu-dilengkapi", label: "Perlu dilengkapi", icon: "list" },
    ],
  },
  admin: {
    title: "Konsol admin",
    label: "Admin",
    sections: [
      { href: "#tindakan", label: "Perlu tindakan", icon: "alert" },
      { href: "#tinjauan", label: "Antrean tinjauan", icon: "shield" },
      { href: "#pembayaran", label: "Pembayaran", icon: "wallet" },
      { href: "#pengguna", label: "Pengguna", icon: "users" },
    ],
  },
};

function LogoutButton() {
  return (
    <form action={logout}>
      <button
        type="submit"
        className="flex h-10 w-full items-center gap-2 rounded-md px-3 text-sm font-semibold text-ink-muted hover:bg-surface hover:text-ink"
      >
        <Icon name="logout" className="size-4" /> Keluar
      </button>
    </form>
  );
}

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
    </>
  );
}

export function DashboardShell({ role, user, children }: { role: Role; user: ShellUser; children: ReactNode }) {
  const config = roles[role];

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
        <div className="mt-6 space-y-0.5">
          <Link href="/" className="flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-ink-muted hover:bg-surface hover:text-ink">
            <Icon name="arrow-left" className="size-4" /> Kembali ke beranda
          </Link>
          <LogoutButton />
        </div>
      </aside>
      </div>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-line bg-desk/95">
          <div className="mx-auto flex h-16 max-w-dash items-center gap-3 px-5 sm:px-8">
            <DashboardNavDrawer title={config.title}>
              <NavContent role={role} />
              <div className="mt-8 space-y-0.5">
                <Link href="/" className="flex h-10 items-center gap-2 rounded-md px-3 text-sm font-semibold text-ink-muted hover:bg-surface hover:text-ink">
                  <Icon name="arrow-left" className="size-4" /> Kembali ke beranda
                </Link>
                <LogoutButton />
              </div>
            </DashboardNavDrawer>
            <p className="truncate text-base font-bold text-ink">{config.title}</p>
            <DemoBadge />
            <div className="ml-auto flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="max-w-48 truncate text-sm font-semibold text-ink">{user.name}</p>
                <p className="max-w-48 truncate text-[0.8125rem] text-ink-subtle">{config.label} · {user.email}</p>
              </div>
              <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-primary-soft text-[0.8125rem] font-bold text-primary-ink">
                {initials(user.name)}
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
