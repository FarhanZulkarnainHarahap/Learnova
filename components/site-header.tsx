import Link from "next/link";
import { CurrencySelect } from "./currency/currency-select";
import { SiteNavDrawer } from "./site-nav-drawer";
import { ButtonLink } from "./ui/button";
import { Icon } from "./ui-icon";

export const publicLinks = [
  { href: "/#kursus", label: "Kursus" },
  { href: "/#cara-belajar", label: "Cara belajar" },
  { href: "/#mengajar", label: "Mengajar" },
  { href: "/dashboard/student", label: "Dashboard demo" },
] as const;

export function Logo({ tone = "ink", compact = false }: { tone?: "ink" | "white"; compact?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 rounded-md text-lg font-extrabold tracking-[-0.02em] ${tone === "white" ? "text-white" : "text-ink"}`}
    >
      <span className="grid size-8 place-items-center rounded-md bg-primary text-white">
        <Icon name="book" className="size-4.5" />
      </span>
      <span className={compact ? "sr-only sm:not-sr-only" : undefined}>Learnova</span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95">
      <div className="mx-auto flex h-16 max-w-page items-center gap-6 px-5 sm:px-8">
        <Logo />
        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {publicLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-semibold text-ink-muted transition-colors duration-(--dur-fast) hover:bg-surface-sunken hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden xl:block">
            <CurrencySelect id="mata-uang-header" />
          </div>
          <ButtonLink href="/auth/login" variant="ghost" className="hidden md:inline-flex">
            Masuk
          </ButtonLink>
          <ButtonLink href="/auth/register">Buat akun</ButtonLink>
          <SiteNavDrawer links={publicLinks} />
        </div>
      </div>
    </header>
  );
}
