import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./ui-icon";
import { Logo } from "./site-header";

type Role = "student" | "lecture" | "admin";
type MenuItem = { href: string; icon: string; label: string; badge?: string };

const menus: Record<Role, MenuItem[]> = {
  student: [
    { href: "#overview", icon: "home", label: "Overview" },
    { href: "#continue", icon: "play", label: "Continue" },
    { href: "#courses", icon: "book", label: "My Courses", badge: "8" },
    { href: "#quiz", icon: "pen", label: "Quiz" },
    { href: "#certificates", icon: "award", label: "Certificates" },
    { href: "#payments", icon: "wallet", label: "Payments" },
    { href: "#wishlist", icon: "heart", label: "Wishlist" },
    { href: "#discussion", icon: "mail", label: "Discussion" },
  ],
  lecture: [
    { href: "#overview", icon: "home", label: "Studio" },
    { href: "#courses", icon: "book", label: "Courses", badge: "12" },
    { href: "#curriculum", icon: "layers", label: "Curriculum" },
    { href: "#lessons", icon: "video", label: "Lessons" },
    { href: "#quiz", icon: "pen", label: "Quiz Builder" },
    { href: "#students", icon: "users", label: "Students" },
    { href: "#reviews", icon: "star", label: "Reviews" },
    { href: "#revenue", icon: "chart", label: "Revenue" },
    { href: "#coupons", icon: "wallet", label: "Coupons" },
  ],
  admin: [
    { href: "#overview", icon: "home", label: "Command Center" },
    { href: "#users", icon: "users", label: "Users" },
    { href: "#instructors", icon: "award", label: "Instructors" },
    { href: "#courses", icon: "book", label: "Courses" },
    { href: "#approvals", icon: "check", label: "Approvals", badge: "14" },
    { href: "#categories", icon: "grid", label: "Categories" },
    { href: "#payments", icon: "wallet", label: "Payments" },
    { href: "#analytics", icon: "chart", label: "Analytics" },
    { href: "#notifications", icon: "bell", label: "Notifications" },
  ],
};

const roleMeta = {
  student: {
    title: "Student Hub",
    subtitle: "Learning progress, quizzes, certificates, and payments.",
    initials: "AF",
    name: "Alya Fadhila",
  },
  lecture: {
    title: "Instructor Studio",
    subtitle: "Build courses, manage lessons, and track student outcomes.",
    initials: "SW",
    name: "Sarah Wijaya",
  },
  admin: {
    title: "Admin Console",
    subtitle: "Control users, courses, payments, approvals, and platform health.",
    initials: "AD",
    name: "Admin",
  },
};

function MenuLink({ item, active = false, tone = "dark" }: { item: MenuItem; active?: boolean; tone?: "dark" | "light" | "pill" }) {
  const base = "flex items-center gap-3 rounded-xl text-sm font-bold transition";
  const styles = {
    dark: active
      ? "bg-blue-600 px-3 py-3 text-white shadow-lg shadow-blue-950/30"
      : "px-3 py-3 text-slate-400 hover:bg-slate-900 hover:text-white",
    light: active
      ? "bg-slate-950 px-3 py-3 text-white shadow-lg shadow-slate-900/10"
      : "px-3 py-3 text-slate-500 hover:bg-slate-100 hover:text-slate-950",
    pill: active
      ? "bg-blue-600 px-4 py-2.5 text-white shadow-lg shadow-blue-600/20"
      : "bg-white px-4 py-2.5 text-slate-600 ring-1 ring-slate-200 hover:text-blue-600",
  };

  return (
    <Link href={item.href} className={`${base} ${styles[tone]}`}>
      <Icon name={item.icon as "home"} className="size-4" />
      <span>{item.label}</span>
      {item.badge && (
        <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] ${active ? "bg-white/20 text-white" : "bg-blue-50 text-blue-600"}`}>
          {item.badge}
        </span>
      )}
    </Link>
  );
}

function TopActions({ role }: { role: Role }) {
  const meta = roleMeta[role];

  return (
    <div className="flex items-center gap-3">
      <button aria-label="Notifications" className="relative rounded-full border border-slate-200 bg-white p-2.5 text-slate-500">
        <Icon name="bell" className="size-4" />
        <span className="absolute right-2 top-2 size-1.5 rounded-full bg-rose-500" />
      </button>
      <div className="hidden text-right sm:block">
        <p className="text-xs font-black text-slate-900">{meta.name}</p>
        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">{role}</p>
      </div>
      <span className="grid size-10 place-items-center rounded-full bg-blue-100 text-xs font-black text-blue-700">{meta.initials}</span>
    </div>
  );
}

function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 lg:px-8">
          <div className="flex items-center justify-between gap-5">
            <Logo />
            <label className="hidden max-w-sm flex-1 items-center gap-2 rounded-full bg-slate-100 px-4 py-2.5 text-slate-400 md:flex">
              <Icon name="search" className="size-4" />
              <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="Search your course, quiz, or notes" />
            </label>
            <TopActions role="student" />
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-1">
            {menus.student.map((item, index) => <MenuLink item={item} active={index === 0} tone="pill" key={item.label} />)}
          </nav>
        </div>
      </header>
      <section className="mx-auto max-w-7xl p-5 lg:px-8">{children}</section>
    </main>
  );
}

function LectureLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white p-5 lg:block">
        <Logo />
        <div className="mt-8 rounded-2xl bg-slate-950 p-4 text-white">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300">Creator Mode</p>
          <h2 className="mt-3 text-lg font-black">Build the next lesson</h2>
          <button className="mt-4 w-full rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-black text-white">+ New course</button>
        </div>
        <p className="mt-8 px-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Instructor menu</p>
        <nav className="mt-3 space-y-1">
          {menus.lecture.map((item, index) => <MenuLink item={item} active={index === 0} tone="light" key={item.label} />)}
        </nav>
      </aside>
      <section className="lg:ml-72">
        <header className="flex min-h-18 items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-blue-600">Instructor Studio</p>
            <h1 className="mt-1 text-lg font-black tracking-tight">Courses, curriculum, students, and revenue</h1>
          </div>
          <TopActions role="lecture" />
        </header>
        <div className="p-5 sm:p-8">{children}</div>
      </section>
    </main>
  );
}

function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <aside className="fixed inset-y-0 left-0 hidden w-72 bg-slate-950 p-5 text-slate-400 xl:block">
        <Logo inverse />
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">System status</p>
          <p className="mt-3 flex items-center gap-2 text-sm font-black text-white"><span className="size-2 rounded-full bg-emerald-400" /> All services operational</p>
        </div>
        <p className="mt-8 px-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600">Admin controls</p>
        <nav className="mt-3 space-y-1">
          {menus.admin.map((item, index) => <MenuLink item={item} active={index === 0} tone="dark" key={item.label} />)}
        </nav>
        <Link href="/" className="absolute bottom-5 left-5 right-5 rounded-xl px-3 py-3 text-sm font-bold transition hover:bg-slate-900 hover:text-white">← Back to site</Link>
      </aside>
      <section className="xl:ml-72">
        <header className="border-b border-slate-800 bg-slate-950 px-5 py-5 text-white sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-300">{roleMeta.admin.title}</p>
              <h1 className="mt-2 text-2xl font-black tracking-tight">{roleMeta.admin.subtitle}</h1>
            </div>
            <div className="flex items-center gap-3">
              <label className="hidden items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-slate-400 lg:flex">
                <Icon name="search" className="size-4" />
                <input className="w-64 bg-transparent text-sm outline-none placeholder:text-slate-500" placeholder="Search user, course, invoice" />
              </label>
              <TopActions role="admin" />
            </div>
          </div>
          <nav className="mt-5 flex gap-2 overflow-x-auto pb-1 xl:hidden">
            {menus.admin.map((item, index) => <MenuLink item={item} active={index === 0} tone="pill" key={item.label} />)}
          </nav>
        </header>
        <div className="p-5 sm:p-8">{children}</div>
      </section>
    </main>
  );
}

export function DashboardShell({ role, children }: { role: Role; children: ReactNode }) {
  if (role === "student") return <StudentLayout>{children}</StudentLayout>;
  if (role === "lecture") return <LectureLayout>{children}</LectureLayout>;
  return <AdminLayout>{children}</AdminLayout>;
}

export function StatCard({ icon, label, value, detail }: { icon: string; label: string; value: string; detail: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon name={icon as "book"} className="size-5" /></span>
        <span className="text-[10px] font-bold text-emerald-600">{detail}</span>
      </div>
      <p className="mt-5 text-2xl font-black tracking-tight">{value}</p>
      <p className="mt-1 text-xs font-semibold text-slate-400">{label}</p>
    </div>
  );
}
