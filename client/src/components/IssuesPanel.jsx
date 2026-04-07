import { severityBadgeClass } from '../utils/severityStyles';
import { ISSUES_PANEL_INSIGHT } from '../utils/sectionInsights.js';
import PriorityBreakdown from './PriorityBreakdown.jsx';
import RichText from './RichText.jsx';
import SectionInsight from './SectionInsight.jsx';

function wcagRefString(issue) {
  const level = issue.wcag_level || 'AA';
  return `WCAG 2.2 ${level} — ${issue.wcag}`;
}

export default function IssuesPanel({ issues }) {
  return (
    <section
      className="flex min-h-[420px] flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg"
      aria-labelledby="issues-panel-heading"
    >
      <h2 id="issues-panel-heading" className="mb-2 text-lg font-semibold text-white">
        Critical issues
      </h2>
      <SectionInsight title={ISSUES_PANEL_INSIGHT.title} className="mb-4">
        {ISSUES_PANEL_INSIGHT.body.map((p) => (
          <p key={p}>
            <RichText>{p}</RichText>
          </p>
        ))}
      </SectionInsight>
      <p className="mb-3 text-sm text-slate-500">
        {issues.length} issue{issues.length === 1 ? '' : 's'} match filters · sorted by priority score
      </p>
      <ul className="custom-scrollbar flex max-h-[min(520px,55vh)] flex-col gap-3 overflow-y-auto pr-1">
        {issues.map((issue) => (
          <li
            key={issue.id}
            className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition hover:border-slate-700"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-medium text-slate-100">{issue.type}</p>
                <p className="mt-0.5 text-xs text-slate-500">{wcagRefString(issue)}</p>
              </div>
              <span
                className={`inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${severityBadgeClass(issue.severity)}`}
              >
                {issue.severity}
              </span>
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-slate-500">Affected</dt>
                <dd className="font-medium text-slate-300">{issue.affected_elements} elements</dd>
              </div>
              <div>
                <dt className="text-slate-500">Priority</dt>
                <dd className="font-mono font-medium text-sky-400">{issue.priority_score}</dd>
              </div>
            </dl>
            <PriorityBreakdown breakdown={issue.priority_breakdown} />
            <p className="mt-3 border-t border-slate-800 pt-3 text-sm leading-relaxed text-slate-400">
              <span className="font-medium text-slate-500">Fix: </span>
              {issue.fix}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
