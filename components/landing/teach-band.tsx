import { ButtonLink } from "../ui/button";
import { Icon } from "../ui-icon";

const steps = [
  { title: "Kirim pendaftaran instruktur", body: "Nama, email, dan kata sandi. Akun dibuat dengan status menunggu persetujuan." },
  { title: "Admin meninjau akun Anda", body: "Anda baru bisa masuk setelah admin menyetujui. Akun yang belum disetujui tidak dapat masuk." },
  { title: "Buat dan ajukan kursus", body: "Susun modul dan pelajaran, lalu kirim kursus untuk ditinjau sebelum terbit." },
];

export function TeachBand() {
  return (
    <section id="mengajar" aria-labelledby="mengajar-judul" className="on-night bg-night text-white">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:py-24">
        <div>
          <h2 id="mengajar-judul" className="font-display text-[clamp(2rem,1.5rem+2vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.015em]">
            Mengajar di Learnova
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-night-ink-muted">
            Untuk praktisi yang ingin menyusun kursus terstruktur. Setiap instruktur dan kursus ditinjau admin lebih dulu.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/auth/register-instructor" variant="on-night" size="lg">
              Daftar sebagai instruktur <Icon name="arrow" className="size-4" />
            </ButtonLink>
            <ButtonLink href="/dashboard/lecture" variant="ghost" size="lg" className="text-night-ink-muted hover:bg-night-raised hover:text-white">
              Lihat studio demo
            </ButtonLink>
          </div>
        </div>
        <ol className="space-y-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-5">
              <span className="tabular grid size-10 shrink-0 place-items-center rounded-full border border-night-line text-sm font-bold text-white">{index + 1}</span>
              <div>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-night-ink-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
