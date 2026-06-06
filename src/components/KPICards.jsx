import React from 'react';

const card = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  padding: 16,
};

function MetricCard({ label, value, sub, color }) {
  return (
    <div style={card}>
      <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 26, fontWeight: 700, color }}>
        {value}
      </div>
      <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{sub}</div>
    </div>
  );
}

export default function KPICards({ summary }) {
  const { total_headlines, composite_score, mean_confidence } = summary;
  const scoreColor = composite_score >= 0.05 ? 'var(--pos)' : composite_score <= -0.05 ? 'var(--neg)' : 'var(--neu)';
  const sign = composite_score >= 0 ? '+' : '';

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
      <MetricCard
        label="Headlines Analysed"
        value={total_headlines.toLocaleString()}
        sub="Last 7 days · NewsAPI"
        color="var(--accent)"
      />
      <MetricCard
        label="Market Sentiment Score"
        value={`${sign}${composite_score.toFixed(3)}`}
        sub="Mean(prob_pos − prob_neg)"
        color={scoreColor}
      />
      <MetricCard
        label="Mean Confidence"
        value={`${(mean_confidence * 100).toFixed(1)}%`}
        sub="Avg FinBERT softmax score"
        color="var(--accent)"
      />
    </div>
  );
}
