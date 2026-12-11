import { UnavailableNote } from "../ui/notice";

/** The order matters here, so the steps are numbered. */
const steps = [
  {
    title: "Pilih kursus",
    body: "Lihat level, jumlah modul, durasi, dan harga dalam Rupiah sebelum mendaftar.",
  },
  {
    title: "Belajar per modul",
    body: "Setiap modul dipecah menjadi pelajaran pendek. Instruktur bisa menandai pelajaran pratinjau yang boleh dibuka tanpa membeli.",
  },
  {
    title: "Pantau progres",
    body: "Dashboard siswa menunjukkan kursus yang sedang berjalan dan pelajaran berikutnya.",
  },
];

export function LearningFlow() {
  return (
    <section id="cara-belajar" aria-labelledby="cara-belajar-judul" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2 id="cara-belajar-judul" className="font-display text-[clamp(2rem,1.5rem+2vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.015em] text-ink">
            Cara belajar di Learnova
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">Tiga langkah, dari memilih kursus sampai tahu persis apa yang dipelajari berikutnya.</p>
        </div>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-4">
                <span className="tabular grid size-11 shrink-0 place-items-center rounded-full border border-ink text-base font-bold text-ink">{index + 1}</span>
                {index < steps.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-line-strong md:block" />}
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 max-w-xs leading-relaxed text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <UnavailableNote className="mt-12">Sedang disiapkan dan belum tersedia di pratinjau ini: pemutar pelajaran, kuis, dan sertifikat.</UnavailableNote>
      </div>
    </section>
  );
}
