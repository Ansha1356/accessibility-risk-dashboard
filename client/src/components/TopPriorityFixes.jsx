import { severityBadgeClass } from '../utils/severityStyles';
import { explainTopPriorityFix } from '../utils/sectionInsights.js';
import PriorityBreakdown from './PriorityBreakdown.jsx';
import RichText from './RichText.jsx';
import SectionInsight from './SectionInsight.jsx';

export default function TopPriorityFixes({ items }) {
  return (
    <section
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg"
      aria-labelledby="top-fixes-heading"
    >
      <h2 id="top-fixes-heading" className="text-lg font-semibold text-white">
        Top 5 priority fixes
      </h2>
      <SectionInsight title="What this section shows" className="mt-3">
        <p>
          The five highest-ranked items from the priority engine (severity, user impact, business risk). Each card
          explains <strong className="text-slate-300">why</strong> it bubbled up and{' '}
          <strong className="text-slate-300">how</strong> to approach remediation—the scan’s fix line is the primary
          action; bullets add proven tactics for that issue type.
        </p>
      </SectionInsight>
      <ol className="mt-5 grid gap-4 md:grid-cols-2">
        {items.map((issue, index) => {
          const { why, approaches } = explainTopPriorityFix(issue);
          return (
            <li
              key={issue.id}
              className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4"
            >
              <div className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/20 text-sm font-bold text-sky-400">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-slate-100">{issue.type}</p>
                    <span className="text-xs text-slate-500">
                      WCAG {issue.wcag_level || 'AA'} · {issue.wcag}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ring-1 ${severityBadgeClass(issue.severity)}`}
                    >
                      {issue.severity}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    <RichText>{why}</RichText>
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Recommended fix</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{issue.fix}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Additional approaches</p>
                <ul className="mt-2 list-inside list-disc space-y-1.5 text-sm text-slate-400">
                  {approaches.map((line) => (
                    <li key={line} className="leading-snug">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <PriorityBreakdown breakdown={issue.priority_breakdown} compact />
            </li>
          );
        })}
      </ol>
    </section>
  );
}
