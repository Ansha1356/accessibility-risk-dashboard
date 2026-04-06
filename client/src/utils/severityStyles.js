export function severityBadgeClass(severity) {
  switch (severity) {
    case 'critical':
      return 'bg-rose-950 text-rose-200 ring-rose-500/40';
    case 'high':
      return 'bg-orange-950 text-orange-200 ring-orange-500/40';
    case 'medium':
      return 'bg-amber-950 text-amber-200 ring-amber-500/40';
    case 'low':
      return 'bg-emerald-950 text-emerald-200 ring-emerald-500/40';
    default:
      return 'bg-slate-800 text-slate-300 ring-slate-600';
  }
}

export function heatmapSeverityClass(severity) {
  switch (severity) {
    case 'critical':
      return 'bg-rose-500/75 border-rose-400';
    case 'high':
      return 'bg-orange-500/70 border-orange-400';
    case 'medium':
      return 'bg-amber-400/65 border-amber-300';
    case 'low':
      return 'bg-emerald-500/55 border-emerald-400';
    default:
      return 'bg-slate-600/50 border-slate-500';
  }
}
