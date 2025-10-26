import { ChatPage as ChatPageClient } from "@/components/pages/ChatPage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function ChatPage() {
  return <ChatPageClient />;
}
