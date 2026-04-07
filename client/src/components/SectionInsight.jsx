/**
 * Consistent explanatory callout for dashboard sections.
 */
export default function SectionInsight({ title, children, className = '' }) {
  return (
    <div
      className={`rounded-xl border border-slate-800/90 bg-slate-950/35 p-4 text-sm leading-relaxed text-slate-400 ${className}`}
    >
      {title ? (
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</h3>
      ) : null}
      <div className="space-y-2">{children}</div>
    </div>
  );
}
