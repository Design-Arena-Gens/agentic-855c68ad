import { DashboardPage as DashboardPageClient } from "@/components/pages/DashboardPage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function DashboardPage() {
  return <DashboardPageClient />;
}
