import type { Metadata } from "next";
import { LectureDashboardPage } from "@/components/dashboard-views";

export const metadata: Metadata = {
  title: "Studio instruktur (demo)",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LectureDashboardPage />;
}
