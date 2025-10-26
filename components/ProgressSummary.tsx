"use client";

import { useMemo } from "react";
import { Bar } from "react-chartjs-2";
import {
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface ProgressSummaryProps {
  progress: Record<string, { score: number; completedTopics: string[] }>;
  loading: boolean;
}

export function ProgressSummary({ progress, loading }: ProgressSummaryProps) {
  const chartData = useMemo(() => {
    const labels = Object.keys(progress);
    const data = labels.map((label) => progress[label]?.score ?? 0);
    return {
      labels,
      datasets: [
        {
          label: "Mastery score",
          data,
          backgroundColor: "rgba(99, 102, 241, 0.7)",
          borderRadius: 12,
        },
      ],
    };
  }, [progress]);

  return (
    <section className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/50 p-8 shadow-xl lg:grid-cols-[1.2fr_1fr]">
      <div className="min-h-[280px]">
        {loading ? (
          <div className="flex h-full items-center justify-center text-slate-400">
            Loading progress...
          </div>
        ) : (
          <Bar
            data={chartData}
            options={{
              responsive: true,
              plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: (ctx) => `${ctx.parsed.y}% mastery` } },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  max: 100,
                  ticks: { color: "#94a3b8" },
                  grid: { color: "rgba(148, 163, 184, 0.2)" },
                },
                x: {
                  ticks: { color: "#94a3b8" },
                  grid: { display: false },
                },
              },
            }}
          />
        )}
      </div>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-primary-200">Learning insights</h3>
        <ul className="space-y-3 text-sm text-slate-300">
          {Object.entries(progress).map(([subject, stats]) => (
            <li key={subject} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center justify-between text-slate-200">
                <span className="font-medium capitalize">{subject}</span>
                <span className="text-primary-300">{stats.score}%</span>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Completed topics: {stats.completedTopics.join(", ")}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
