import { useState } from 'react';
import type { Tweaks } from '../../types';
import { INITIAL_STRATEGIES } from '../../data/mock';
import { fmt } from '../../utils/format';
import StrategyCard from './StrategyCard';

interface Props {
  tweaks: Tweaks;
}

export default function StrategiesTab({ tweaks }: Props) {
  const [strategies, setStrategies] = useState(INITIAL_STRATEGIES);
  const [globalKill, setGlobalKill] = useState(false);

  const toggleStrategy = (id: number) => {
    if (globalKill) return;
    setStrategies(prev => prev.map(s =>
      s.id === id ? { ...s, running: !s.running, elapsed: s.running ? 0 : s.elapsed } : s
    ));
  };

  const setCapital = (id: number, cap: number) => {
    setStrategies(prev => prev.map(s => s.id === id ? { ...s, capitalLimit: cap } : s));
  };

  const handleKillSwitch = () => {
    const next = !globalKill;
    setGlobalKill(next);
    if (next) setStrategies(prev => prev.map(s => ({ ...s, running: false })));
  };

  const runningCount  = strategies.filter(s => s.running).length;
  const totalCapital  = strategies.reduce((sum, s) => sum + s.capitalUsed, 0);
  const combinedPnl   = strategies.reduce((sum, s) => sum + s.pnlToday, 0);

  const summaryCards = [
    { label: 'Active Strategies',     value: `${runningCount} / ${strategies.length}` },
    { label: 'Total Capital Deployed', value: `$${fmt(totalCapital)}` },
    { label: 'Combined P&L Today',    value: `${combinedPnl >= 0 ? '+$' : '-$'}${fmt(Math.abs(combinedPnl))}` },
  ];

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Global kill switch */}
      <div style={{
        background: globalKill ? '#fef2f2' : 'var(--surface)',
        border: `1px solid ${globalKill ? '#fca5a5' : 'var(--border)'}`,
        borderRadius: 'var(--radius)', padding: '16px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: 'var(--shadow)', transition: 'all 0.3s',
      }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, color: globalKill ? 'var(--down)' : 'var(--text)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>⚡</span> Global Kill Switch
          </div>
          <div style={{ fontSize: 12, color: globalKill ? '#ef4444' : 'var(--text2)', marginTop: 3 }}>
            {globalKill
              ? 'ALL strategies stopped. Agent is paused.'
              : `${runningCount} of ${strategies.length} strategies running`}
          </div>
        </div>
        <button
          onClick={handleKillSwitch}
          style={{
            padding: '10px 24px', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer',
            fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 14,
            background: globalKill ? 'var(--up)' : '#ef4444',
            color: 'white', transition: 'all 0.2s',
            boxShadow: globalKill ? '0 0 0 3px rgba(0,200,150,0.2)' : '0 0 0 3px rgba(239,68,68,0.2)',
          }}
        >
          {globalKill ? '▶ Resume All' : '⏹ Kill All'}
        </button>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
        {summaryCards.map((c, i) => (
          <div key={i} style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', padding: '16px 20px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>{c.label}</div>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 22, fontWeight: 600 }}>{c.value}</div>
          </div>
        ))}
      </div>

      {/* Strategy cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px,1fr))', gap: 16 }}>
        {strategies.map(s => (
          <StrategyCard
            key={s.id}
            strat={s}
            onToggle={toggleStrategy}
            onCapitalChange={setCapital}
            tweaks={tweaks}
          />
        ))}
      </div>
    </div>
  );
}
