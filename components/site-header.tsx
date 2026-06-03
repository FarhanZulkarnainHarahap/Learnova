import Link from "next/link";
import { Icon } from "./ui-icon";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 text-xl font-black tracking-tight ${inverse ? "text-white" : "text-slate-900"}`}>
      <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
        <Icon name="book" className="size-5" />
      </span>
      Learnova<span className="text-blue-500">.</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-8 px-5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
          <Link href="/dashboard/student" className="flex items-center gap-1.5 hover:text-blue-600"><Icon name="grid" className="size-4" />Demo</Link>
          <Link href="/#benefits" className="hover:text-blue-600">Why Learnova</Link>
          <Link href="/#instructors" className="hover:text-blue-600">Instructors</Link>
        </nav>
        <label className="ml-auto hidden max-w-xs flex-1 items-center gap-2 rounded-full bg-slate-100 px-4 py-2.5 text-slate-400 lg:flex">
          <Icon name="search" className="size-4" />
          <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder="What do you want to learn?" />
        </label>
        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <Link href="/auth/login" className="hidden rounded-full px-4 py-2 text-sm font-bold text-slate-700 transition hover:text-blue-600 sm:block">Log in</Link>
          <Link href="/auth/register" className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">Get started</Link>
          <button aria-label="Open menu" className="text-slate-700 md:hidden"><Icon name="menu" /></button>
        </div>
      </div>
    </header>
  );
}
