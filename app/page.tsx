import { CourseCatalog } from "@/components/landing/course-catalog";
import { HeroPreview } from "@/components/landing/hero-preview";
import { LearningFlow } from "@/components/landing/learning-flow";
import { TeachBand } from "@/components/landing/teach-band";
import { SplitHeading } from "@/components/motion/split-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { DemoBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui-icon";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="konten" className="flex-1">
        <section aria-labelledby="hero-judul" className="mx-auto grid max-w-page items-center gap-14 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-20 lg:pb-28">
          <div>
            <SplitHeading
              id="hero-judul"
              className="font-display max-w-[15ch] text-[clamp(2.5rem,1.4rem+3vw,3.75rem)] leading-[1.05] font-medium tracking-[-0.02em] text-ink"
            >
              Kursus online skill digital, satu pelajaran per sesi.
            </SplitHeading>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              Pengembangan web, desain, data, bisnis, dan pemasaran, disusun per modul dengan progres yang jelas, supaya Anda selalu tahu pelajaran berikutnya.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#kursus" size="lg">
                Jelajahi kursus <Icon name="arrow" className="size-4" />
              </ButtonLink>
              <ButtonLink href="/dashboard/student" variant="secondary" size="lg">
                Lihat dashboard demo
              </ButtonLink>
            </div>
            <p className="mt-8 flex max-w-xl items-start gap-2 text-sm leading-6 text-ink-subtle">
              <Icon name="info" className="mt-0.5 size-4 shrink-0" />
              <span>Versi pratinjau: akun dan pembayaran belum aktif, dan semua kursus di halaman ini adalah contoh.</span>
            </p>
          </div>
          <HeroPreview />
        </section>

        <section id="kursus" aria-labelledby="kursus-judul" className="mx-auto max-w-page px-5 pb-24 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-16">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <h2 id="kursus-judul" className="font-display text-[clamp(2rem,1.5rem+2vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.015em] text-ink">
                  Katalog kursus
                </h2>
                <DemoBadge />
              </div>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">Cari menurut topik atau instruktur, lalu persempit dengan kategori.</p>
            </div>
          </div>
          <CourseCatalog />
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-lg border border-line bg-surface px-6 py-5">
            <p className="flex-1 text-ink-muted">
              <span className="font-semibold text-ink">Siap mencoba?</span> Membuat akun siswa tidak dipungut biaya. Pembelian kursus dibuka setelah pembayaran aktif.
            </p>
            <ButtonLink href="/auth/register">Buat akun</ButtonLink>
          </div>
        </section>

        <LearningFlow />
        <TeachBand />
      </main>
      <SiteFooter />
    </>
  );
}
