import { FILTER_BAR_INSIGHT } from '../utils/sectionInsights.js';
import RichText from './RichText.jsx';

const SEVERITY_OPTIONS = ['all', 'critical', 'high', 'medium', 'low'];
const WCAG_OPTIONS = ['all', 'A', 'AA', 'AAA'];

export default function FilterBar({ severityFilter, wcagFilter, onSeverityChange, onWcagChange }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm font-medium text-slate-300">Filters</p>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-slate-400">
          <span className="sr-only">Filter by severity</span>
          <span aria-hidden>Severity</span>
          <select
            value={severityFilter}
            onChange={(e) => onSeverityChange(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-200 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
          >
            {SEVERITY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'all' ? 'All severities' : opt.charAt(0).toUpperCase() + opt.slice(1)}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-400">
          <span className="sr-only">Filter by WCAG level</span>
          <span aria-hidden>WCAG level</span>
          <select
            value={wcagFilter}
            onChange={(e) => onWcagChange(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-200 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
          >
            {WCAG_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt === 'all' ? 'All levels' : `Level ${opt}`}
              </option>
            ))}
          </select>
        </label>
      </div>
      </div>
      <p className="text-xs leading-relaxed text-slate-500">
        <RichText>{FILTER_BAR_INSIGHT}</RichText>
      </p>
    </div>
  );
}
