import type { Metadata } from "next";
import { AdminDashboardPage } from "@/components/dashboard-views";

export const metadata: Metadata = {
  title: "Konsol admin (demo)",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AdminDashboardPage />;
}
