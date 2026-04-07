import RichText from './RichText.jsx';

export default function DashboardSummary({ paragraphs }) {
  const list = paragraphs?.length ? paragraphs : [];

  return (
    <section
      className="rounded-2xl border border-sky-900/50 bg-gradient-to-br from-slate-900/90 to-slate-900/60 p-6 shadow-lg shadow-black/20"
      aria-labelledby="dashboard-summary-heading"
    >
      <div className="mb-4 flex items-start gap-3">
        <div
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400"
          aria-hidden
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M4 19V5M4 19h16M7 16l3-5 3 2 4-6 3 4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <h2 id="dashboard-summary-heading" className="text-lg font-semibold text-white">
            At a glance
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Auto-generated read of compliance, backlog, page hotspots, and debt trends.
          </p>
        </div>
      </div>
      <div className="space-y-3 text-sm leading-relaxed text-slate-300" role="region" aria-live="polite">
        {list.map((p, idx) => (
          <p key={idx}>
            <RichText>{p}</RichText>
          </p>
        ))}
      </div>
    </section>
  );
}
