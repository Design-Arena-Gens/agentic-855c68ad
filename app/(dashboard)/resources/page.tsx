import { ResourcesPage as ResourcesPageClient } from "@/components/pages/ResourcesPage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function ResourcesPage() {
  return <ResourcesPageClient />;
}
