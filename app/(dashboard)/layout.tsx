import { ReactNode } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";

function DashboardNav() {
  const { signOutUser } = useAuth();

  return (
    <nav className="flex items-center justify-between border-b border-slate-800 bg-slate-900/60 px-6 py-4 backdrop-blur">
      <Link href="/dashboard" className="text-xl font-semibold text-primary-200">
        Smart Tutor
      </Link>
      <div className="flex items-center gap-4 text-sm">
        <Link href="/dashboard" className="hover:text-primary-300 transition-colors">
          Dashboard
        </Link>
        <Link href="/resources" className="hover:text-primary-300 transition-colors">
          Resources
        </Link>
        <Link href="/chat" className="hover:text-primary-300 transition-colors">
          Chatbot
        </Link>
        <button
          onClick={signOutUser}
          className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-primary-400 hover:text-primary-300 transition-colors"
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <DashboardNav />
      <main className="mx-auto w-full max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
