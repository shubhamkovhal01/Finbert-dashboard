import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Pipeline from './components/Pipeline';
import KPICards from './components/KPICards';
import TrendChart from './components/TrendChart';
import DistributionPanel from './components/DistributionPanel';
import HeadlineFeed from './components/HeadlineFeed';
import CorrelationPanel from './components/CorrelationPanel';

const TABS = ['Overview', 'Correlation Analysis'];

export default function App() {
  const [headlines,    setHeadlines]    = useState([]);
  const [summary,      setSummary]      = useState(null);
  const [correlation,  setCorrelation]  = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [error,        setError]        = useState(null);
  const [activeTab,    setActiveTab]    = useState('Overview');

  useEffect(() => {
    async function load() {
      try {
        const [hlRes, sumRes] = await Promise.all([
          fetch(process.env.PUBLIC_URL + '/headlines.json'),
          fetch(process.env.PUBLIC_URL + '/summary.json'),
        ]);
        if (!hlRes.ok || !sumRes.ok) throw new Error('JSON files not found');
        const [hl, sum] = await Promise.all([hlRes.json(), sumRes.json()]);
        setHeadlines(hl);
        setSummary(sum);

        // correlation.json is optional — only exists if you ran Section 5
        try {
          const corrRes = await fetch(process.env.PUBLIC_URL + '/correlation.json');
          if (corrRes.ok) setCorrelation(await corrRes.json());
        } catch (_) {}

        setLoading(false);
      } catch (e) {
        setError(e.message);
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '80px 20px', fontFamily: 'var(--mono)', color: 'var(--muted)' }}>
      ⏳ Loading data…
    </div>
  );

  if (error) return (
    <div style={{ textAlign: 'center', padding: '80px 20px', fontFamily: 'var(--mono)' }}>
      <div style={{ color: '#dc2626', fontSize: 14, marginBottom: 12 }}>❌ {error}</div>
      <div style={{ color: 'var(--muted)', fontSize: 12, lineHeight: 1.7 }}>
        Place <code>headlines.json</code>, <code>summary.json</code> (and optionally <code>correlation.json</code>)<br />
        inside the <code>public/</code> folder, then restart with <code>npm start</code>.
      </div>
    </div>
  );

  return (
    <>
      <Header generatedAt={summary?.generated_at} />

      {/* Tab bar */}
      <div style={{
        display: 'flex', gap: 0,
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)',
        paddingLeft: 24,
      }}>
        {TABS.filter(t => t !== 'Correlation Analysis' || correlation).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              fontFamily: 'var(--sans)',
              fontSize: 13,
              fontWeight: activeTab === tab ? 600 : 400,
              padding: '12px 20px',
              background: 'transparent',
              border: 'none',
              borderBottom: activeTab === tab ? '2px solid var(--accent)' : '2px solid transparent',
              color: activeTab === tab ? 'var(--accent)' : 'var(--muted)',
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ padding: '20px 24px', maxWidth: 1000, margin: '0 auto' }}>
        <Pipeline />

        {activeTab === 'Overview' && (
          <>
            <KPICards summary={summary} />
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 16, marginBottom: 16 }}>
              <TrendChart daily={summary.daily} />
              <DistributionPanel summary={summary} />
            </div>
            <HeadlineFeed
              headlines={headlines}
              labelCounts={summary.label_counts}
              total={summary.total_headlines}
            />
          </>
        )}

        {activeTab === 'Correlation Analysis' && correlation && (
          <CorrelationPanel correlation={correlation} />
        )}
      </div>

      <div style={{
        textAlign: 'center', padding: 16,
        fontSize: 11, color: 'var(--muted)',
        fontFamily: 'var(--mono)',
        borderTop: '1px solid var(--border)',
        marginTop: 8,
      }}>
        FinBERT · ProsusAI/finbert (HuggingFace) · Trained on Financial PhraseBank · Inference via Transformers 4.x · Data via NewsAPI
      </div>
    </>
  );
}
