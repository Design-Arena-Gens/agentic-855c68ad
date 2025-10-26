"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

interface LearningResource {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  link: string;
}

const mockResources: LearningResource[] = [
  {
    id: "res-math-1",
    title: "Adaptive Algebra Workbook",
    description: "Boost foundational algebra with adaptive challenges.",
    category: "mathematics",
    difficulty: "beginner",
    link: "https://www.khanacademy.org/math/algebra",
  },
  {
    id: "res-code-1",
    title: "Algorithm Visualizer",
    description: "Interactive visualizations for sorting and searching algorithms.",
    category: "programming",
    difficulty: "intermediate",
    link: "https://algorithm-visualizer.org/",
  },
  {
    id: "res-sci-1",
    title: "Virtual Physics Lab",
    description: "Run digital experiments to reinforce physics concepts.",
    category: "science",
    difficulty: "advanced",
    link: "https://phet.colorado.edu/",
  },
];

export function ResourcesPage() {
  const { user } = useAuth();
  const [resources, setResources] = useState<LearningResource[]>(mockResources);

  useEffect(() => {
    const fetchUserPaths = async () => {
      if (!user?.uid || !db || !isFirebaseConfigured) return;
      const ref = collection(db, "learningPaths");
      const snapshot = await getDocs(query(ref, where("uid", "==", user.uid)));
      if (!snapshot.empty) {
        const extra = snapshot.docs.map((docSnap: any) => ({
          id: docSnap.id,
          title: docSnap.get("title") ?? "Custom Path",
          description: (docSnap.get("topics") ?? []).join(", "),
          category: "personalized",
          difficulty: "intermediate" as const,
          link: "#",
        }));
        setResources((prev) => [...extra, ...prev]);
      }
    };
    fetchUserPaths();
  }, [user?.uid]);

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h2 className="text-2xl font-semibold text-primary-200">Learning resources</h2>
        <p className="text-slate-300">
          Curated materials aligned to your growth plan. Dive into lesson guides, interactive labs, and project-based exercises tailored to your goals.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {resources.map((resource) => (
          <article key={resource.id} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 shadow-xl">
            <div className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-500">
              <span>{resource.category}</span>
              <span>{resource.difficulty}</span>
            </div>
            <h3 className="mt-3 text-lg font-semibold text-slate-100">{resource.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{resource.description}</p>
            <a
              href={resource.link}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm text-primary-300 hover:text-primary-200"
            >
              Explore resource
              <span aria-hidden>→</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
