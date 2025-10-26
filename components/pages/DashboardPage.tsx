"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { db, upsertProgress, isFirebaseConfigured } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { DashboardHero } from "@/components/DashboardHero";
import { ProgressSummary } from "@/components/ProgressSummary";
import { Recommendations } from "@/components/Recommendations";

interface ProgressData {
  data: Record<string, { score: number; completedTopics: string[] }>;
}

const defaultProgress: Record<string, { score: number; completedTopics: string[] }> = {
  mathematics: { score: 68, completedTopics: ["Algebra", "Geometry"] },
  programming: { score: 52, completedTopics: ["Variables", "Loops"] },
  science: { score: 74, completedTopics: ["Physics", "Chemistry"] },
};

export function DashboardPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(defaultProgress);

  useEffect(() => {
    const fetchProgress = async () => {
      if (!user?.uid || !db || !isFirebaseConfigured) {
        setLoading(false);
        return;
      }
      const ref = doc(db, "progress", user.uid);
      const snapshot = await getDoc(ref);
      if (snapshot.exists()) {
        const docData = snapshot.data() as ProgressData;
        if (docData?.data) {
          setProgress(docData.data);
          setLoading(false);
          return;
        }
      }
      await upsertProgress(user.uid, defaultProgress);
      setProgress(defaultProgress);
      setLoading(false);
    };
    fetchProgress();
  }, [user?.uid]);

  const weakAreas = useMemo(() => {
    const entries = Object.entries(progress);
    return entries
      .filter(([, stats]) => stats.score < 65)
      .map(([subject]) => subject);
  }, [progress]);

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-8">
      <DashboardHero name={user.displayName ?? user.email ?? "Learner"} weakAreas={weakAreas} />
      <ProgressSummary progress={progress} loading={loading} />
      <Recommendations weakAreas={weakAreas} />
    </div>
  );
}
