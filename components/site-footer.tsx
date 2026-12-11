import Link from "next/link";
import { Logo } from "./site-header";

const groups = [
  {
    title: "Belajar",
    links: [
      { href: "/#kursus", label: "Kursus" },
      { href: "/#cara-belajar", label: "Cara belajar" },
      { href: "/auth/register", label: "Buat akun siswa" },
      { href: "/auth/login", label: "Masuk" },
    ],
  },
  {
    title: "Mengajar",
    links: [
      { href: "/#mengajar", label: "Mengajar di Learnova" },
      { href: "/auth/register-instructor", label: "Daftar sebagai instruktur" },
    ],
  },
  {
    title: "Dashboard demo",
    links: [
      { href: "/dashboard/student", label: "Siswa" },
      { href: "/dashboard/lecture", label: "Instruktur" },
      { href: "/dashboard/admin", label: "Admin" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="on-night bg-night text-night-ink-muted">
      <div className="mx-auto grid max-w-page gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div>
          <Logo tone="white" />
          <p className="mt-4 max-w-xs text-sm leading-6">
            Pratinjau platform kursus online. Data kursus dan dashboard di situs ini adalah contoh.
          </p>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-bold text-white">{group.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="rounded-sm hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-night-line">
        <p className="mx-auto max-w-page px-5 py-5 text-[0.8125rem] sm:px-8">
          © 2026 Learnova. Kebijakan privasi dan syarat layanan sedang disiapkan dan belum tersedia di pratinjau ini.
        </p>
      </div>
    </footer>
  );
}
