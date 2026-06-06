import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1e293b', border: '1px solid #334155',
      borderRadius: 8, padding: '10px 14px', fontSize: 12,
    }}>
      <div style={{ color: '#94a3b8', marginBottom: 6, fontFamily: 'var(--mono)' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: <strong>{p.value.toFixed(1)}%</strong>
        </div>
      ))}
    </div>
  );
};

export default function TrendChart({ daily }) {
  const data = daily.map(d => ({
    date: d.date.slice(5),
    Positive: d.positive,
    Negative: d.negative,
    Neutral:  d.neutral,
  }));

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: 20,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <span style={{ fontWeight: 600, fontSize: 13 }}>Sentiment trend</span>
        <span style={{
          fontSize: 10, background: 'var(--surface2)', border: '1px solid var(--border)',
          color: 'var(--muted)', padding: '2px 7px', borderRadius: 4,
          fontFamily: 'var(--mono)',
        }}>daily · {daily.length} days</span>
      </div>

      <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
        {[['Positive','#16a34a'], ['Negative','#dc2626'], ['Neutral','#d97706']].map(([label, color]) => (
          <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--muted)' }}>
            <span style={{ width: 10, height: 10, borderRadius: 2, background: color, display: 'inline-block' }} />
            {label}
          </span>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false}
            tickFormatter={v => `${v}%`} domain={[0, 80]} />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="Positive" stroke="#16a34a" strokeWidth={2}
            dot={{ r: 3, fill: '#16a34a' }} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="Negative" stroke="#dc2626" strokeWidth={2}
            strokeDasharray="4 3" dot={{ r: 3, fill: '#dc2626' }} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="Neutral"  stroke="#d97706" strokeWidth={2}
            strokeDasharray="2 2" dot={{ r: 3, fill: '#d97706' }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
