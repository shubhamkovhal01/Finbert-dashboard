import React from 'react';

const SECTOR_META = {
  Technology: { icon: '💻', bg: '#dcfce7' },
  Financials:  { icon: '🏦', bg: '#fee2e2' },
  Energy:      { icon: '⚡', bg: '#dcfce7' },
  Healthcare:  { icon: '💊', bg: '#fef3c7' },
  Automotive:  { icon: '🚗', bg: '#e0f2fe' },
  Macro:       { icon: '🌍', bg: '#f3e8ff' },
};

function BarRow({ label, pct, color, textColor }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 9 }}>
      <div style={{ fontSize: 12, color: 'var(--text)', width: 72, flexShrink: 0 }}>{label}</div>
      <div style={{
        flex: 1, height: 8, background: 'var(--surface2)',
        borderRadius: 4, overflow: 'hidden', border: '1px solid var(--border)',
      }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4 }} />
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: textColor, width: 36, textAlign: 'right' }}>
        {pct}%
      </div>
    </div>
  );
}

export default function DistributionPanel({ summary }) {
  const { label_pct, label_counts, total_headlines, sector_scores } = summary;

  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', padding: 20,
    }}>
      <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
        Label distribution
        <span style={{
          fontSize: 10, background: 'var(--surface2)', border: '1px solid var(--border)',
          color: 'var(--muted)', padding: '2px 7px', borderRadius: 4, fontFamily: 'var(--mono)',
        }}>n={total_headlines.toLocaleString()}</span>
      </div>

      <BarRow label="Positive" pct={label_pct.pos} color="var(--pos-mid)" textColor="var(--pos)" />
      <BarRow label="Negative" pct={label_pct.neg} color="var(--neg-mid)" textColor="var(--neg)" />
      <BarRow label="Neutral"  pct={label_pct.neu} color="var(--neu-mid)" textColor="var(--neu)" />

      <div style={{ fontWeight: 600, fontSize: 13, margin: '20px 0 12px' }}>Sector scores</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        {sector_scores.slice(0, 6).map(s => {
          const meta  = SECTOR_META[s.sector] || { icon: '📊', bg: '#f1f5f9' };
          const color = s.score >= 0.05 ? 'var(--pos)' : s.score <= -0.05 ? 'var(--neg)' : 'var(--neu)';
          const sign  = s.score >= 0 ? '+' : '';
          return (
            <div key={s.sector} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 10px', border: '1px solid var(--border)',
              borderRadius: 8, background: 'var(--surface2)',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 6, background: meta.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, flexShrink: 0,
              }}>{meta.icon}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 500 }}>{s.sector}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color }}>{sign}{s.score.toFixed(3)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
