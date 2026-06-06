import React from 'react';
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
  BarChart, Bar, Cell,
} from 'recharts';

const COLORS = {
  Technology: '#3b82f6', Financials: '#f87171', Energy: '#4ade80',
  Healthcare: '#fbbf24', Automotive: '#a78bfa', Macro: '#34d399',
};

const cardStyle = {
  background: 'var(--surface)', border: '1px solid var(--border)',
  borderRadius: 'var(--radius)', padding: 20,
};

const headingStyle = { fontWeight: 600, fontSize: 13, marginBottom: 14 };

const badgeStyle = {
  fontSize: 10, background: 'var(--surface2)', border: '1px solid var(--border)',
  color: 'var(--muted)', padding: '2px 7px', borderRadius: 4,
  fontFamily: 'var(--mono)', marginLeft: 8,
};

export default function CorrelationPanel({ correlation }) {
  if (!correlation) return null;

  const { overall, by_sector, scatter_data } = correlation;

  const scatterBySector = {};
  scatter_data.forEach(d => {
    if (!scatterBySector[d.sector]) scatterBySector[d.sector] = [];
    scatterBySector[d.sector].push({ x: d.sentiment, y: d.return });
  });

  const barData = [...by_sector].sort((a, b) => b.r - a.r);

  const rColor = overall.pearson_r >= 0.1 ? '#4ade80' : overall.pearson_r <= -0.1 ? '#f87171' : '#fbbf24';
  const rSign  = overall.pearson_r >= 0 ? '+' : '';

  return (
    <div style={{ marginTop: 16 }}>
      {/* Overall stats strip */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 12, marginBottom: 16,
      }}>
        {[
          { label: 'Pearson r (overall)', value: `${rSign}${overall.pearson_r.toFixed(4)}`, color: rColor, sub: overall.significant ? 'Statistically significant' : 'Not significant (p>0.05)' },
          { label: 'p-value', value: overall.p_value.toFixed(4), color: 'var(--accent)', sub: overall.significant ? '< 0.05 threshold' : '> 0.05 threshold' },
          { label: 'Data points', value: overall.n.toLocaleString(), color: 'var(--accent)', sub: 'Sector × ticker × day' },
        ].map(m => (
          <div key={m.label} style={cardStyle}>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>{m.label}</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 22, fontWeight: 700, color: m.color }}>{m.value}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: 16 }}>
        {/* Scatter */}
        <div style={cardStyle}>
          <div style={headingStyle}>
            Sentiment vs next-day return
            <span style={badgeStyle}>scatter · all sectors</span>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 10 }}>
            {Object.entries(COLORS).map(([sector, color]) => (
              <span key={sector} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--muted)' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block' }} />
                {sector}
              </span>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <ScatterChart margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="x" type="number" name="Sentiment" tick={{ fontSize: 10, fill: '#94a3b8' }}
                label={{ value: 'Sentiment score', position: 'insideBottom', offset: -2, fontSize: 11, fill: '#64748b' }}
                axisLine={false} tickLine={false} />
              <YAxis dataKey="y" type="number" name="Return %" tick={{ fontSize: 10, fill: '#94a3b8' }}
                tickFormatter={v => `${v.toFixed(1)}%`} axisLine={false} tickLine={false} />
              <ReferenceLine x={0} stroke="#475569" strokeDasharray="3 3" />
              <ReferenceLine y={0} stroke="#475569" strokeDasharray="3 3" />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                content={({ payload }) => {
                  if (!payload?.length) return null;
                  const d = payload[0]?.payload;
                  return (
                    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, padding: '8px 12px', fontSize: 11 }}>
                      <div style={{ color: '#94a3b8', marginBottom: 4, fontFamily: 'var(--mono)' }}>{d?.sector}</div>
                      <div style={{ color: '#f1f5f9' }}>Sentiment: {d?.x?.toFixed(3)}</div>
                      <div style={{ color: '#f1f5f9' }}>Return: {d?.y?.toFixed(2)}%</div>
                    </div>
                  );
                }}
              />
              {Object.entries(scatterBySector).map(([sector, pts]) => (
                <Scatter key={sector} name={sector} data={pts} fill={COLORS[sector] || '#94a3b8'} opacity={0.65} />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Per-sector bar */}
        <div style={cardStyle}>
          <div style={headingStyle}>Correlation by sector</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} layout="vertical" margin={{ top: 4, right: 40, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" horizontal={false} />
              <XAxis type="number" domain={[-0.6, 0.6]} tick={{ fontSize: 10, fill: '#94a3b8' }}
                tickFormatter={v => v.toFixed(1)} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="sector" tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false} tickLine={false} width={72} />
              <ReferenceLine x={0} stroke="#94a3b8" strokeWidth={0.8} />
              <Tooltip
                content={({ payload }) => {
                  if (!payload?.length) return null;
                  const d = payload[0]?.payload;
                  return (
                    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, padding: '8px 12px', fontSize: 11 }}>
                      <div style={{ color: '#f1f5f9' }}>{d?.sector}</div>
                      <div style={{ color: '#94a3b8' }}>r = {d?.r?.toFixed(4)}, n = {d?.n}</div>
                    </div>
                  );
                }}
              />
              <Bar dataKey="r" radius={[0, 3, 3, 0]}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[entry.sector] || '#94a3b8'} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Interpretation box */}
      <div style={{
        marginTop: 16, padding: '14px 18px',
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderLeft: '3px solid var(--accent)', borderRadius: 'var(--radius)',
      }}>
        <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 6, color: 'var(--accent)' }}>
          Interpretation
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
          {Math.abs(overall.pearson_r) < 0.1
            ? `Overall Pearson r = ${rSign}${overall.pearson_r.toFixed(4)} — weak correlation, which is the expected result. Markets are semi-efficient: if daily news sentiment reliably predicted next-day prices, that signal would be arbitraged away by quant funds almost immediately. This confirms FinBERT is capturing genuine sentiment signal, while demonstrating that sentiment alone is not sufficient as a predictive feature in isolation.`
            : Math.abs(overall.pearson_r) < 0.3
            ? `Overall Pearson r = ${rSign}${overall.pearson_r.toFixed(4)} — modest correlation detected. This suggests sector-specific news may have some short-term price impact, though the effect is small and would need a longer dataset to confirm reliability.`
            : `Overall Pearson r = ${rSign}${overall.pearson_r.toFixed(4)} — unexpectedly strong correlation. Verify that price return dates are strictly t+1 relative to news publication dates to rule out data leakage.`
          }
        </div>
      </div>
    </div>
  );
}
