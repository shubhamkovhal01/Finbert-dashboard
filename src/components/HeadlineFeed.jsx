import React, { useState } from 'react';

const FILTERS = [
  { key: 'all', label: 'All',      activeClass: 'all' },
  { key: 'pos', label: 'Positive', activeClass: 'pos' },
  { key: 'neg', label: 'Negative', activeClass: 'neg' },
  { key: 'neu', label: 'Neutral',  activeClass: 'neu' },
];

const FILTER_STYLES = {
  all: { background: 'var(--accent)',   color: '#fff',         border: '1px solid var(--accent)' },
  pos: { background: 'var(--pos-bg)',   color: 'var(--pos)',   border: '1px solid var(--pos-mid)' },
  neg: { background: 'var(--neg-bg)',   color: 'var(--neg)',   border: '1px solid var(--neg-mid)' },
  neu: { background: 'var(--neu-bg)',   color: 'var(--neu)',   border: '1px solid var(--neu-mid)' },
  inactive: { background: 'var(--surface)', color: 'var(--muted)', border: '1px solid var(--border)' },
};

const PILL_STYLES = {
  pos: { background: 'var(--pos-bg)', color: 'var(--pos)' },
  neg: { background: 'var(--neg-bg)', color: 'var(--neg)' },
  neu: { background: 'var(--neu-bg)', color: 'var(--neu)' },
};

const CONF_COLORS = { pos: 'var(--pos-mid)', neg: 'var(--neg-mid)', neu: 'var(--neu-mid)' };

export default function HeadlineFeed({ headlines, labelCounts, total }) {
  const [active, setActive] = useState('all');

  const filtered = active === 'all' ? headlines : headlines.filter(h => h.sentiment === active);

  const countFor = key => key === 'all' ? total : (labelCounts[key] || 0);

  return (
    <div style={{
      background: 'var(--surface)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius)', padding: 20,
    }}>
      <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
        Live headline feed
        <span style={{
          fontSize: 10, background: 'var(--surface2)', border: '1px solid var(--border)',
          color: 'var(--muted)', padding: '2px 7px', borderRadius: 4, fontFamily: 'var(--mono)',
        }}>FinBERT classified</span>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 12,
              padding: '5px 12px',
              borderRadius: 6,
              cursor: 'pointer',
              transition: 'all 0.15s',
              ...(active === f.key ? FILTER_STYLES[f.key] : FILTER_STYLES.inactive),
            }}
          >
            {f.label} ({countFor(f.key).toLocaleString()})
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 400, overflowY: 'auto' }}>
        {filtered.slice(0, 100).map((h, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'flex-start', gap: 10,
            padding: '10px 12px', borderRadius: 8,
            border: '1px solid var(--border)', background: 'var(--surface2)',
          }}>
            <span style={{
              flexShrink: 0,
              fontFamily: 'var(--mono)', fontSize: 10, fontWeight: 700,
              padding: '3px 8px', borderRadius: 4, marginTop: 1,
              ...PILL_STYLES[h.sentiment],
            }}>
              {h.sentiment.toUpperCase()}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, lineHeight: 1.4, marginBottom: 5 }}>{h.text}</div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500 }}>{h.source}</span>
                <span style={{
                  fontSize: 10, background: 'var(--surface)', border: '1px solid var(--border)',
                  color: 'var(--muted)', padding: '1px 6px', borderRadius: 3,
                }}>{h.sector}</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)' }}>
                  {Math.round(h.confidence * 100)}% conf
                </span>
              </div>
              <div style={{
                height: 3, borderRadius: 2, marginTop: 5,
                background: CONF_COLORS[h.sentiment],
                width: `${Math.round(h.confidence * 100)}%`,
              }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
