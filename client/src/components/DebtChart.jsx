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

export default function DebtChart({ history }) {
  const data = (history || []).map((h) => ({
    date: h.date,
    issues: h.issues,
    weighted_score: h.weighted_score ?? Math.max(0, 100 - h.issues / 4),
  }));

  return (
    <section
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg"
      aria-labelledby="debt-chart-heading"
    >
      <h2 id="debt-chart-heading" className="mb-1 text-lg font-semibold text-white">
        Accessibility debt tracker
      </h2>
      <p className="mb-6 text-sm text-slate-500">Trend of open issues and severity-weighted health score</p>
      <div className="h-72 w-full">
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
