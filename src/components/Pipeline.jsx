import React from 'react';

const STEPS = [
  { icon: '📰', label: 'News Scraping',      sub: 'NewsAPI · 7 days' },
  { icon: '🧹', label: 'Preprocessing',      sub: 'Tokenise · truncate' },
  { icon: '🤖', label: 'FinBERT Inference',  sub: 'Softmax logits', active: true },
  { icon: '📊', label: 'Aggregation',        sub: 'Sector · time' },
  { icon: '📈', label: 'Dashboard',          sub: 'This view' },
];

export default function Pipeline() {
  return (
    <div style={{
      display: 'flex',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      overflow: 'hidden',
      marginBottom: 16,
    }}>
      {STEPS.map((s, i) => (
        <div key={i} style={{
          flex: 1,
          padding: '12px 10px',
          textAlign: 'center',
          borderRight: i < STEPS.length - 1 ? '1px solid var(--border)' : 'none',
          background: s.active ? 'rgba(30,58,95,0.04)' : 'transparent',
        }}>
          <div style={{ fontSize: 18, marginBottom: 4 }}>{s.icon}</div>
          <div style={{
            fontWeight: 600,
            fontSize: 11,
            color: s.active ? 'var(--accent)' : 'var(--text)',
            marginBottom: 2,
          }}>{s.label}</div>
          <div style={{ fontSize: 10, color: 'var(--muted)' }}>{s.sub}</div>
        </div>
      ))}
    </div>
  );
}
