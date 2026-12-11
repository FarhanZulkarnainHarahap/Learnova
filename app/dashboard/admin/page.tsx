import type { Metadata } from "next";
import { AdminDashboardPage } from "@/components/dashboard-views";
import { requireRole } from "@/lib/server/session";

export const metadata: Metadata = {
  title: "Konsol admin",
  robots: { index: false, follow: false },
};

export default async function Page() {
  const user = await requireRole("admin");
  return <AdminDashboardPage user={{ name: user.name, email: user.email }} />;
}
