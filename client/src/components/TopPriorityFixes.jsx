import { severityBadgeClass } from '../utils/severityStyles';

export default function TopPriorityFixes({ items }) {
  return (
    <section
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg"
      aria-labelledby="top-fixes-heading"
    >
      <h2 id="top-fixes-heading" className="mb-4 text-lg font-semibold text-white">
        Top 5 priority fixes
      </h2>
      <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        {items.map((issue, index) => (
          <li
            key={issue.id}
            className="flex gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-3"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/20 text-sm font-bold text-sky-400">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium text-slate-100">{issue.type}</p>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ring-1 ${severityBadgeClass(issue.severity)}`}
                >
                  {issue.severity}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-slate-400">{issue.fix}</p>
              <p className="mt-2 font-mono text-xs text-sky-400/90">Priority {issue.priority_score}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
