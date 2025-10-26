"use client";

interface DashboardHeroProps {
  name: string;
  weakAreas: string[];
}

export function DashboardHero({ name, weakAreas }: DashboardHeroProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 shadow-2xl">
      <h2 className="text-2xl font-semibold text-primary-200">Welcome back, {name} 👋</h2>
      <p className="mt-3 max-w-2xl text-slate-300">
        Smart Tutor analyses your progress to craft personalized learning journeys. Explore recommendations, revisit weak areas, and chat with your AI mentor for instant support.
      </p>
      <div className="mt-6">
        <span className="text-sm uppercase tracking-wide text-slate-500">Focus zones</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {weakAreas.length > 0 ? (
            weakAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-primary-400/40 bg-primary-500/10 px-4 py-1.5 text-sm text-primary-200"
              >
                {area}
              </span>
            ))
          ) : (
            <span className="text-sm text-slate-400">You&apos;re on track across all domains. Keep it up!</span>
          )}
        </div>
      </div>
    </section>
  );
}
