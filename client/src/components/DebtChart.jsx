import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { getDebtTrackerInsights } from '../utils/sectionInsights.js';
import RichText from './RichText.jsx';
import SectionInsight from './SectionInsight.jsx';

export default function DebtChart({ history }) {
  const data = (history || []).map((h) => ({
    date: h.date,
    issues: h.issues,
    weighted_score: h.weighted_score ?? Math.max(0, 100 - h.issues / 4),
  }));

  const { why, reading, improve, snapshotNote } = getDebtTrackerInsights(history);

  return (
    <section
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg"
      aria-labelledby="debt-chart-heading"
    >
      <h2 id="debt-chart-heading" className="mb-1 text-lg font-semibold text-white">
        Accessibility debt tracker
      </h2>
      <p className="text-sm text-slate-500">Trend of open issues and severity-weighted health score</p>

      <p className="mt-3 text-sm text-slate-400">{snapshotNote}</p>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <SectionInsight title="Why track this">
          {why.map((p) => (
            <p key={p}>
              <RichText>{p}</RichText>
            </p>
          ))}
        </SectionInsight>
        <SectionInsight title="How to read the chart">
          {reading.map((p) => (
            <p key={p}>
              <RichText>{p}</RichText>
            </p>
          ))}
        </SectionInsight>
        <SectionInsight title="How this chart can improve">
          <ul className="list-inside list-disc space-y-2">
            {improve.map((p) => (
              <li key={p} className="text-slate-400">
                <RichText>{p}</RichText>
              </li>
            ))}
          </ul>
        </SectionInsight>
      </div>

      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="left" stroke="#94a3b8" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" domain={[0, 100]} tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '8px',
              }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="issues"
              name="Issues count"
              stroke="#f97316"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="weighted_score"
              name="Severity-weighted score"
              stroke="#38bdf8"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
