"use client";

import React, { ReactNode, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signOut,
  User,
} from "firebase/auth";
import { usePathname, useRouter } from "next/navigation";
import { auth, isFirebaseConfigured } from "@/lib/firebase";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signOutUser: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      if (!isFirebaseConfigured) {
        router.replace("/");
      }
      return () => undefined;
    }
    const unsub = onAuthStateChanged(auth, (currentUser: any) => {
      setUser(currentUser);
      setLoading(false);
      const currentPath = pathname ?? "/";
      const protectedRoutes = ["/dashboard", "/chat", "/resources"];
      const isProtected = protectedRoutes.some((route) =>
        currentPath.startsWith(route),
      );
      if (!currentUser && isProtected) {
        router.replace("/");
      }
      if (currentUser && currentPath === "/") {
        router.replace("/dashboard");
      }
    });
    return () => unsub();
  }, [pathname, router]);

  const signOutUser = async () => {
    await signOut(auth);
    router.replace("/");
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
