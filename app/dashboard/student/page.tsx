import type { Metadata } from "next";
import { StudentDashboardPage } from "@/components/dashboard-views";

export const metadata: Metadata = {
  title: "Dashboard siswa (demo)",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <StudentDashboardPage />;
}
