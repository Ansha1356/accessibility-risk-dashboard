import { useState } from 'react';
import { heatmapSeverityClass } from '../utils/severityStyles';
import { HEATMAP_INSIGHT } from '../utils/sectionInsights.js';
import RichText from './RichText.jsx';
import SectionInsight from './SectionInsight.jsx';

function ZoneTile({ zone, hovered, setHovered }) {
  const isHovered = hovered === zone.id;
  const spanClass = zone.colSpan === 2 ? 'col-span-2' : '';

  return (
    <div
      className={`relative flex min-h-[76px] items-center justify-center rounded-lg border-2 text-center text-xs font-medium text-white shadow-inner transition ${heatmapSeverityClass(zone.severity)} ${spanClass}`}
      onMouseEnter={() => setHovered(zone.id)}
      onMouseLeave={() => setHovered(null)}
      tabIndex={0}
      onFocus={() => setHovered(zone.id)}
      onBlur={() => setHovered(null)}
    >
      <span className="pointer-events-none px-2 drop-shadow-md">{zone.label}</span>
      {isHovered && (
        <div
          role="tooltip"
          className="absolute left-1/2 top-full z-10 mt-2 w-[min(100%,240px)] -translate-x-1/2 rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-left text-[11px] text-slate-200 shadow-xl"
        >
          <p className="font-semibold text-white">{zone.issue_type}</p>
          <p className="mt-1 capitalize text-slate-400">Severity: {zone.severity}</p>
        </div>
      )}
    </div>
  );
}

export default function PageHeatmap({ zones }) {
  const [hovered, setHovered] = useState(null);
  const list = zones?.length ? zones : [];

  return (
    <section
      className="flex min-h-[420px] flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg"
      aria-labelledby="heatmap-heading"
    >
      <h2 id="heatmap-heading" className="mb-1 text-lg font-semibold text-white">
        Page-level heatmap
      </h2>
      <p className="text-sm text-slate-500">Simulated layout — hover regions for issue details</p>
      <SectionInsight title={HEATMAP_INSIGHT.title} className="mt-3 mb-4">
        {HEATMAP_INSIGHT.body.map((p) => (
          <p key={p}>
            <RichText>{p}</RichText>
          </p>
        ))}
      </SectionInsight>
      <div
        className="relative flex-1 rounded-xl border border-slate-800 bg-slate-950 p-3"
        role="img"
        aria-label="Mock webpage with accessibility risk overlays"
      >
        <div className="grid grid-cols-2 gap-2" style={{ minHeight: '320px' }}>
          {list.map((zone) => (
            <ZoneTile key={zone.id} zone={zone} hovered={hovered} setHovered={setHovered} />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-slate-500">
          <span className="flex items-center gap-1">
            <span className="h-2 w-4 rounded bg-emerald-500/55" /> Low risk
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-4 rounded bg-amber-400/65" /> Medium
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-4 rounded bg-orange-500/70" /> High
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-4 rounded bg-rose-500/75" /> Critical
          </span>
        </div>
      </div>
    </section>
  );
}
