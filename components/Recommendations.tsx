interface RecommendationsProps {
  weakAreas: string[];
}

const fallbackRecommendations: Record<string, string[]> = {
  mathematics: [
    "Review Algebra foundations",
    "Practice geometry proofs",
    "Attempt adaptive quizzes on calculus basics",
  ],
  programming: [
    "Revisit algorithm complexity notes",
    "Build a mini project on data structures",
    "Complete coding kata focused on recursion",
  ],
  science: [
    "Watch conceptual videos on thermodynamics",
    "Solve problem sets for chemical bonding",
    "Join the lab simulation for optics experiments",
  ],
};

export function Recommendations({ weakAreas }: RecommendationsProps) {
  const domains = weakAreas.length > 0 ? weakAreas : Object.keys(fallbackRecommendations);
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8 shadow-xl">
      <h3 className="text-lg font-semibold text-primary-200">Recommended next steps</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {domains.map((domain) => (
          <article key={domain} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h4 className="text-base font-semibold capitalize text-primary-100">{domain}</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {(fallbackRecommendations[domain] ?? ["Explore curated lessons and challenges."]).map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
