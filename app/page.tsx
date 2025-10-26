import { AuthPage } from "@/components/pages/AuthPage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function Page() {
  return <AuthPage />;
}
