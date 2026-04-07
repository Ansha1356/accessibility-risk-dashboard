import { useEffect, useMemo, useState } from 'react';
import ScoreSection from './components/ScoreSection.jsx';
import IssuesPanel from './components/IssuesPanel.jsx';
import PageHeatmap from './components/PageHeatmap.jsx';
import DebtChart from './components/DebtChart.jsx';
import FilterBar from './components/FilterBar.jsx';
import TopPriorityFixes from './components/TopPriorityFixes.jsx';
import DashboardSummary from './components/DashboardSummary.jsx';
import { rankIssuesByPriority } from './utils/priorityEngine.js';
import { buildDashboardSummary } from './utils/dashboardSummary.js';

const API_URL = '/api/accessibility-report';

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [wcagFilter, setWcagFilter] = useState('all');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!cancelled) setData(json);
      } catch (e) {
        if (!cancelled) setError(e.message || 'Failed to load report');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const rankedAll = useMemo(() => {
    if (!data?.issues) return [];
    return rankIssuesByPriority(data.issues);
  }, [data]);

  const filteredIssues = useMemo(() => {
    return rankedAll.filter((issue) => {
      if (severityFilter !== 'all' && issue.severity !== severityFilter) return false;
      if (wcagFilter !== 'all' && (issue.wcag_level || 'AA') !== wcagFilter) return false;
      return true;
    });
  }, [rankedAll, severityFilter, wcagFilter]);

  const topFive = useMemo(() => rankedAll.slice(0, 5), [rankedAll]);

  const dashboardSummary = useMemo(
    () =>
      buildDashboardSummary({
        score: data?.score,
        wcagBreakdown: data?.wcag_breakdown,
        rankedIssues: rankedAll,
        history: data?.history,
        heatmapZones: data?.heatmap_zones,
      }),
    [data, rankedAll]
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <p className="text-slate-400">Loading accessibility report…</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
        <p className="text-rose-400">Could not load report: {error || 'Unknown error'}</p>
        <p className="text-sm text-slate-500">Ensure the API is running on port 3001.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-sky-400/90">Engineering</p>
            <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Accessibility risk & compliance
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-400">
              WCAG-oriented overview, prioritized backlog, and debt trends for your web app.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8">
        <ScoreSection score={data.score} wcagBreakdown={data.wcag_breakdown} />

        <DashboardSummary paragraphs={dashboardSummary.paragraphs} />

        <FilterBar
          severityFilter={severityFilter}
          wcagFilter={wcagFilter}
          onSeverityChange={setSeverityFilter}
          onWcagChange={setWcagFilter}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <IssuesPanel issues={filteredIssues} />
          <PageHeatmap zones={data.heatmap_zones} />
        </div>

        <TopPriorityFixes items={topFive} />

        <DebtChart history={data.history} />
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-600">
        Data from GET /api/accessibility-report · Priority score uses severity, user impact, and business risk weights
      </footer>
    </div>
  );
}
