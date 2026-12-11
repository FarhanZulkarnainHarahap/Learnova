"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";

/** Shown when the session cannot be verified (API down or timed out). */
export default function DashboardError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main id="konten" className="mx-auto flex min-h-dvh max-w-md flex-col justify-center px-5 py-16">
      <Notice tone="danger" title="Dashboard belum bisa dibuka">
        Server Learnova sedang tidak dapat dihubungi, jadi sesi Anda tidak bisa diperiksa. Coba lagi beberapa saat lagi.
      </Notice>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={() => retry()}>Coba lagi</Button>
        <Link href="/" className="inline-flex h-10 items-center rounded-md px-3 text-sm font-semibold text-ink-muted hover:text-ink">
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
