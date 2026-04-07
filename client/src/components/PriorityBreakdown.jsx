/**
 * Shows how priority_score is composed (50% severity + 30% impact + 20% business risk weights).
 */
export default function PriorityBreakdown({ breakdown, compact = false }) {
  if (!breakdown) return null;

  const { severity_contribution, impact_contribution, risk_contribution, total } = breakdown;

  if (compact) {
    return (
      <div className="mt-2 space-y-1 font-mono text-[10px] leading-tight text-slate-500">
        <p className="text-slate-400">
          Score {total}{' '}
          <span className="text-slate-600">
            (sev {severity_contribution} + impact {impact_contribution} + risk {risk_contribution})
          </span>
        </p>
      </div>
    );
  }

  return (
    <div
      className="mt-3 rounded-lg border border-slate-800/80 bg-slate-900/50 p-3 text-xs"
      role="group"
      aria-label="Priority score breakdown"
    >
      <p className="mb-2 font-medium text-slate-400">Priority score breakdown</p>
      <p className="mb-2 font-mono text-slate-200">
        Total: <span className="text-sky-400">{total}</span>
        <span className="text-slate-500"> = 50%·severity + 30%·impact + 20%·risk</span>
      </p>
      <dl className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
        <div className="rounded border border-slate-800 bg-slate-950/40 px-2 py-1.5">
          <dt className="text-[10px] uppercase tracking-wide text-slate-500">Severity (×0.5)</dt>
          <dd className="font-mono text-slate-200">{severity_contribution}</dd>
        </div>
        <div className="rounded border border-slate-800 bg-slate-950/40 px-2 py-1.5">
          <dt className="text-[10px] uppercase tracking-wide text-slate-500">User impact (×0.3)</dt>
          <dd className="font-mono text-slate-200">{impact_contribution}</dd>
        </div>
        <div className="rounded border border-slate-800 bg-slate-950/40 px-2 py-1.5">
          <dt className="text-[10px] uppercase tracking-wide text-slate-500">Business risk (×0.2)</dt>
          <dd className="font-mono text-slate-200">{risk_contribution}</dd>
        </div>
      </dl>
    </div>
  );
}
