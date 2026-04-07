import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { SCORE_SECTION_INSIGHT } from '../utils/sectionInsights.js';
import RichText from './RichText.jsx';
import SectionInsight from './SectionInsight.jsx';

const COLORS = {
  A: '#34d399',
  AA: '#38bdf8',
  AAA: '#a78bfa',
};

function ProgressBar({ label, value, colorClass }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-slate-400">
        <span>WCAG {label}</span>
        <span className="font-medium text-slate-200">{value}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all ${colorClass}`}
          style={{ width: `${Math.min(100, value)}%` }}
        />
      </div>
    </div>
  );
}

export default function ScoreSection({ score, wcagBreakdown }) {
  const donutData = [
    { name: 'Level A', value: wcagBreakdown.A, key: 'A' },
    { name: 'Level AA', value: wcagBreakdown.AA, key: 'AA' },
    { name: 'Level AAA', value: wcagBreakdown.AAA, key: 'AAA' },
  ];

  return (
    <section
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-black/20"
      aria-labelledby="compliance-score-heading"
    >
      <SectionInsight title={SCORE_SECTION_INSIGHT.title} className="mb-6">
        {SCORE_SECTION_INSIGHT.body.map((p) => (
          <p key={p}>
            <RichText>{p}</RichText>
          </p>
        ))}
      </SectionInsight>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-6">
          <div
            className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500/20 to-violet-500/20 ring-2 ring-sky-500/30"
            role="img"
            aria-label={`Overall accessibility score ${score} out of 100`}
          >
            <div className="text-center">
              <p id="compliance-score-heading" className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Score
              </p>
              <p className="text-4xl font-bold tabular-nums text-white">{score}</p>
              <p className="text-xs text-slate-500">/ 100</p>
            </div>
          </div>
          <div className="min-w-0 flex-1 space-y-4">
            <h2 className="text-lg font-semibold text-white">WCAG compliance</h2>
            <ProgressBar label="A" value={wcagBreakdown.A} colorClass="bg-emerald-500" />
            <ProgressBar label="AA" value={wcagBreakdown.AA} colorClass="bg-sky-500" />
            <ProgressBar label="AAA" value={wcagBreakdown.AAA} colorClass="bg-violet-500" />
          </div>
        </div>
        <div className="h-56 w-full max-w-sm lg:w-72">
          <p className="mb-2 text-center text-xs font-medium text-slate-500">Breakdown (donut)</p>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={donutData}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={3}
                dataKey="value"
                nameKey="name"
              >
                {donutData.map((entry) => (
                  <Cell key={entry.key} fill={COLORS[entry.key]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val) => [`${val}%`, 'Compliance']}
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
