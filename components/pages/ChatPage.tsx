"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { recordChatMessage } from "@/lib/firebase";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  createdAt: string;
}

export function ChatPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const createId = () => {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
    return Math.random().toString(36).slice(2);
  };

  const sendMessage = async (event: FormEvent) => {
    event.preventDefault();
    if (!input.trim() || !user?.uid) return;
    const userMessage: ChatMessage = {
      id: createId(),
      sender: "user",
      text: input.trim(),
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    await recordChatMessage(user.uid, userMessage.text, "user");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.text, uid: user.uid }),
      });
      const data = await response.json();
      const botMessage: ChatMessage = {
        id: createId(),
        sender: "bot",
        text: data.reply ?? "I'm still learning and couldn't find the best answer yet.",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMessage]);
      await recordChatMessage(user.uid, botMessage.text, "bot");
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: createId(),
          sender: "bot",
          text: "Something went wrong while generating a response. Please try again.",
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/50 p-8 shadow-xl lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col">
        <header>
          <h2 className="text-xl font-semibold text-primary-200">AI mentor chat</h2>
          <p className="text-sm text-slate-400">Ask for explanations, resources, or quick check-ins on your progress.</p>
        </header>
        <div className="mt-6 flex-1 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60">
          <div className="h-[420px] space-y-4 overflow-y-auto p-6">
            {messages.length === 0 && (
              <p className="text-center text-sm text-slate-500">
                Send a message to get learning guidance tailored to you.
              </p>
            )}
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <span
                  className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm shadow ${
                    message.sender === "user"
                      ? "bg-primary-500/90 text-white"
                      : "bg-slate-800/90 text-slate-100"
                  }`}
                >
                  {message.text}
                </span>
              </div>
            ))}
            <div ref={endRef} />
          </div>
        </div>
        <form onSubmit={sendMessage} className="mt-4 flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a topic, request resources, or plan your study session..."
            className="flex-1 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-primary-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-400 disabled:cursor-not-allowed disabled:bg-slate-700"
          >
            {loading ? "Thinking..." : "Send"}
          </button>
        </form>
      </div>
      <aside className="space-y-6 rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
        <h3 className="text-base font-semibold text-primary-100">How Smart Tutor helps</h3>
        <ul className="space-y-3 text-sm text-slate-300">
          <li className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h4 className="font-semibold text-primary-200">Personalized tips</h4>
            <p className="mt-1 text-slate-400">
              The chatbot adapts answers based on your recent focus areas and performance trends.
            </p>
          </li>
          <li className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h4 className="font-semibold text-primary-200">Resource linking</h4>
            <p className="mt-1 text-slate-400">
              Get quick access to curated lessons, quizzes, and projects with each reply.
            </p>
          </li>
          <li className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h4 className="font-semibold text-primary-200">Study planning</h4>
            <p className="mt-1 text-slate-400">
              Ask for weekly plans or topic breakdowns to stay on track with your targets.
            </p>
          </li>
        </ul>
      </aside>
    </section>
  );
}
