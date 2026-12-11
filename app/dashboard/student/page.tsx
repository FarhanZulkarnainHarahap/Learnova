import type { Metadata } from "next";
import { StudentDashboardPage } from "@/components/dashboard-views";
import { requireRole } from "@/lib/server/session";

export const metadata: Metadata = {
  title: "Dashboard siswa",
  robots: { index: false, follow: false },
};

export default async function Page() {
  const user = await requireRole("student");
  return <StudentDashboardPage user={{ name: user.name, email: user.email }} />;
}
