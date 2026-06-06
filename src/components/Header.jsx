import React, { useEffect, useRef } from 'react';

const TICKERS = [
  { sym: 'AAPL', val: '+1.3%', up: true }, { sym: 'NVDA', val: '+3.8%', up: true },
  { sym: 'TSLA', val: '-2.1%', up: false }, { sym: 'JPM',  val: '+0.6%', up: true },
  { sym: 'MSFT', val: '+0.9%', up: true },  { sym: 'AMZN', val: '-0.4%', up: false },
  { sym: 'GS',   val: '-1.2%', up: false }, { sym: 'BTC',  val: '+5.2%', up: true },
  { sym: 'GOOGL',val: '+1.7%', up: true },  { sym: 'META', val: '-0.8%', up: false },
];

const styles = {
  header: {
    background: 'var(--accent)',
    padding: '20px 28px 16px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  h1: {
    fontFamily: 'var(--mono)',
    fontSize: 17,
    color: '#fff',
    fontWeight: 700,
    letterSpacing: '-0.5px',
  },
  sub: { fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 3, fontWeight: 300 },
  right: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 },
  badge: {
    background: 'rgba(255,255,255,0.12)',
    color: '#fff',
    border: '1px solid rgba(255,255,255,0.2)',
    fontFamily: 'var(--mono)',
    fontSize: 11,
    padding: '4px 10px',
    borderRadius: 6,
  },
  genTime: { fontFamily: 'var(--mono)', fontSize: 10, color: 'rgba(255,255,255,0.4)' },
  tickerBar: {
    background: '#0a2540',
    padding: '8px 0',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
};

export default function Header({ generatedAt }) {
  const innerRef = useRef(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    let x = 0;
    const width = el.scrollWidth / 2;
    const tick = () => {
      x -= 0.5;
      if (Math.abs(x) >= width) x = 0;
      el.style.transform = `translateX(${x}px)`;
      requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const items = [...TICKERS, ...TICKERS];

  return (
    <>
      <div style={styles.header}>
        <div>
          <div style={styles.h1}>FinBERT Sentiment Pipeline</div>
          <div style={styles.sub}>Real-time NLP analysis of financial news · ProsusAI/finbert</div>
        </div>
        <div style={styles.right}>
          <span style={styles.badge}>ProsusAI/finbert · 512-token</span>
          {generatedAt && (
            <span style={styles.genTime}>
              Generated: {new Date(generatedAt).toLocaleString()}
            </span>
          )}
        </div>
      </div>

      <div style={styles.tickerBar}>
        <div ref={innerRef} style={{ display: 'inline-flex', gap: 32, willChange: 'transform' }}>
          {items.map((t, i) => (
            <span key={i} style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'rgba(255,255,255,0.7)', display: 'flex', gap: 8 }}>
              <span style={{ color: '#fff', fontWeight: 700 }}>{t.sym}</span>
              <span style={{ color: t.up ? '#4ade80' : '#f87171' }}>{t.val}</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
