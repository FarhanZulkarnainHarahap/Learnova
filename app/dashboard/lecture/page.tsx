import type { Metadata } from "next";
import { LectureDashboardPage } from "@/components/dashboard-views";
import { requireRole } from "@/lib/server/session";

export const metadata: Metadata = {
  title: "Studio instruktur",
  robots: { index: false, follow: false },
};

export default async function Page() {
  const user = await requireRole("lecture");
  return <LectureDashboardPage user={{ name: user.name, email: user.email }} />;
}
