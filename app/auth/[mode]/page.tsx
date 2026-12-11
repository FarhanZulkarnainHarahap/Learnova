import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { Logo } from "@/components/site-header";
import { Icon } from "@/components/ui-icon";
import { Notice } from "@/components/ui/notice";
import { dashboardFor, getSession } from "@/lib/server/session";
import { AUTH_MODES, isAuthMode, type AuthMode } from "@/lib/auth-validation";

export const dynamicParams = false;

export function generateStaticParams() {
  return AUTH_MODES.map((mode) => ({ mode }));
}

const copy: Record<
  AuthMode,
  { metaTitle: string; title: string; lede: string; switchText: string; switchLink: string; switchHref: string; asideTitle: string; aside: { title: string; body: string }[] }
> = {
  login: {
    metaTitle: "Masuk",
    title: "Masuk ke Learnova",
    lede: "Lanjutkan kursus yang sedang Anda ikuti.",
    switchText: "Belum punya akun?",
    switchLink: "Buat akun siswa",
    switchHref: "/auth/register",
    asideTitle: "Setelah masuk",
    aside: [
      { title: "Lanjutkan pelajaran", body: "Dashboard siswa menampilkan kursus yang sedang berjalan dan pelajaran berikutnya." },
      { title: "Akses sesuai peran", body: "Siswa, instruktur, dan admin masing-masing punya dashboard sendiri. Hak akses diperiksa oleh server." },
      { title: "Akun instruktur", body: "Akun instruktur baru bisa masuk setelah disetujui admin." },
    ],
  },
  register: {
    metaTitle: "Buat akun siswa",
    title: "Buat akun siswa",
    lede: "Akun siswa tidak dipungut biaya. Anda membayar per kursus, dalam Rupiah.",
    switchText: "Sudah punya akun?",
    switchLink: "Masuk",
    switchHref: "/auth/login",
    asideTitle: "Yang Anda dapat",
    aside: [
      { title: "Pelajaran pratinjau", body: "Instruktur bisa menandai pelajaran yang boleh dibuka sebelum membeli. Pemutarnya belum tersedia di versi ini." },
      { title: "Progres per modul", body: "Kursus dipecah menjadi modul dan pelajaran pendek, dengan progres yang tercatat." },
      { title: "Harga yang jelas", body: "Harga ditetapkan server dan ditagih dalam Rupiah. Mata uang lain hanya perkiraan." },
    ],
  },
  "register-instructor": {
    metaTitle: "Daftar sebagai instruktur",
    title: "Daftar sebagai instruktur",
    lede: "Ajukan akun instruktur. Admin meninjau setiap pendaftaran sebelum akun bisa dipakai.",
    switchText: "Ingin belajar saja?",
    switchLink: "Buat akun siswa",
    switchHref: "/auth/register",
    asideTitle: "Proses pendaftaran",
    aside: [
      { title: "1. Kirim pendaftaran", body: "Akun dibuat dengan status menunggu persetujuan." },
      { title: "2. Tinjauan admin", body: "Selama menunggu, akun belum bisa dipakai untuk masuk." },
      { title: "3. Mulai menyusun kursus", body: "Setelah disetujui, buat kursus dan ajukan untuk ditinjau sebelum terbit." },
    ],
  },
};

export async function generateMetadata({ params }: PageProps<"/auth/[mode]">): Promise<Metadata> {
  const { mode } = await params;
  return isAuthMode(mode) ? { title: copy[mode].metaTitle } : {};
}

export default async function AuthPage({ params, searchParams }: PageProps<"/auth/[mode]">) {
  const { mode } = await params;
  if (!isAuthMode(mode)) notFound();
  const page = copy[mode];

  // Already signed in (verified by the API): go to the user's own dashboard.
  const session = await getSession();
  if (session.state === "user") redirect(dashboardFor[session.user.role].href);

  const query = await searchParams;
  const notice =
    mode === "login" && query.keluar === "1"
      ? ({ tone: "success", text: "Anda sudah keluar dari Learnova." } as const)
      : mode === "login" && query.sesi === "diperlukan"
        ? ({ tone: "info", text: "Masuk dulu untuk membuka dashboard. Jika sesi Anda berakhir, silakan masuk lagi." } as const)
        : null;

  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_minmax(24rem,0.8fr)]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          <Link href="/" className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-semibold text-ink-muted hover:text-ink">
            <Icon name="arrow-left" className="size-4" /> Beranda
          </Link>
        </div>

        <main id="konten" className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <h1 className="font-display text-[clamp(2rem,1.5rem+2vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.015em] text-ink">{page.title}</h1>
          <p className="mt-3 text-ink-muted">{page.lede}</p>

          {notice && (
            <Notice tone={notice.tone} className="mt-6">
              {notice.text}
            </Notice>
          )}

          <div className="mt-8">
            <AuthForm mode={mode} />
          </div>

          <p className="mt-8 text-sm text-ink-muted">
            {page.switchText}{" "}
            <Link href={page.switchHref} className="font-semibold text-primary-strong underline-offset-4 hover:underline">
              {page.switchLink}
            </Link>
          </p>
          {mode === "login" && (
            <p className="mt-2 text-sm text-ink-muted">
              Ingin mengajar?{" "}
              <Link href="/auth/register-instructor" className="font-semibold text-primary-strong underline-offset-4 hover:underline">
                Daftar sebagai instruktur
              </Link>
            </p>
          )}
        </main>
      </div>

      <aside aria-labelledby="info-samping" className="on-night hidden bg-night px-12 py-14 text-white lg:flex lg:flex-col lg:justify-center">
        <div className="max-w-sm">
          <h2 id="info-samping" className="font-display text-3xl font-medium tracking-[-0.01em]">
            {page.asideTitle}
          </h2>
          <ul className="mt-8 space-y-7">
            {page.aside.map((item) => (
              <li key={item.title} className="border-t border-night-line pt-5">
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1.5 text-sm leading-6 text-night-ink-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
