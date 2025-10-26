"use client";

import { FormEvent, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, ensureUserProfile, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";

export function AuthPage() {
  const { loading } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!auth || !isFirebaseConfigured) {
      setError("Smart Tutor requires Firebase configuration. Add your project keys to .env.local.");
      return;
    }
    try {
      if (mode === "signup") {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await ensureUserProfile(cred);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    }
  };

  const handleGoogle = async () => {
    if (!auth || !googleProvider || !isFirebaseConfigured) {
      setError("Google sign-in requires Firebase configuration.");
      return;
    }
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      await ensureUserProfile(credential);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
    }
  };

  if (loading) {
    return (
      <main className="flex items-center justify-center min-h-screen">
        <div className="text-lg animate-pulse">Loading Smart Tutor...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900/70 border border-slate-800 rounded-2xl p-8 space-y-6 shadow-xl">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold text-primary-300">Smart Tutor</h1>
          <p className="text-slate-300">
            Personalized learning companion. {mode === "login" ? "Welcome back!" : "Create your account."}
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-400"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-primary-500 hover:bg-primary-400 transition-colors py-3 font-semibold"
          >
            {mode === "login" ? "Log In" : "Sign Up"}
          </button>
        </form>
        <button
          onClick={handleGoogle}
          className="w-full rounded-lg border border-slate-700 hover:border-primary-400 hover:text-primary-300 transition-colors py-3 font-semibold"
        >
          Continue with Google
        </button>
        {error && <div className="text-sm text-red-400 text-center">{error}</div>}
        <div className="text-sm text-slate-400 text-center">
          {mode === "login" ? (
            <button className="underline" onClick={() => setMode("signup")}>Create an account</button>
          ) : (
            <button className="underline" onClick={() => setMode("login")}>Already have an account? Log in</button>
          )}
        </div>
      </div>
    </main>
  );
}
