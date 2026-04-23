import { useState } from 'react';
import type { Strategy, Tweaks } from '../../types';
import { fmt, fmtTime } from '../../utils/format';
import StatusPill from '../StatusPill';

interface Props {
  strat: Strategy;
  onToggle: (id: number) => void;
  onCapitalChange: (id: number, cap: number) => void;
  tweaks: Tweaks;
}

export default function StrategyCard({ strat, onToggle, onCapitalChange, tweaks }: Props) {
  const [localCap, setLocalCap] = useState(strat.capitalLimit);
  const pct = (strat.capitalUsed / strat.capitalLimit) * 100;
  const elapsedPct = strat.running ? (strat.elapsed / strat.runtime) * 100 : 0;

  const stats: { label: string; value: string | number; up?: boolean }[] = [
    {
      label: "Today's P&L",
      value: strat.running ? `${strat.pnlToday >= 0 ? '+' : '-'}$${fmt(Math.abs(strat.pnlToday))}` : '—',
      up: strat.running ? strat.pnlToday >= 0 : undefined,
    },
    { label: 'Trades',   value: strat.trades || '—' },
    { label: 'Win Rate', value: strat.winRate != null ? `${(strat.winRate * 100).toFixed(0)}%` : '—' },
    { label: 'Elapsed',  value: strat.running ? fmtTime(strat.elapsed) : '—' },
  ];

  return (
    <div style={{
      background: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)',
      border: `1px solid ${strat.running ? 'rgba(0,200,150,0.25)' : 'var(--border)'}`,
      padding: 24, display: 'flex', flexDirection: 'column', gap: 16,
      transition: 'border-color 0.3s',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{strat.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text2)' }}>{strat.desc}</div>
        </div>
        <StatusPill running={strat.running} />
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ background: 'var(--surface2)', borderRadius: 'var(--radius-sm)', padding: '10px 14px' }}>
            <div style={{ fontSize: 10, color: 'var(--text3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
              {s.label}
            </div>
            <div style={{
              fontFamily: 'DM Mono, monospace', fontSize: 16, fontWeight: 500,
              color: s.up != null ? (s.up ? 'var(--up)' : 'var(--down)') : 'var(--text)',
            }}>
              {String(s.value)}
            </div>
          </div>
        ))}
      </div>

      {/* Capital allocation */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 12 }}>
          <span style={{ color: 'var(--text2)', fontWeight: 500 }}>Capital Allocation</span>
          <span style={{ fontFamily: 'DM Mono, monospace' }}>${fmt(strat.capitalUsed)} / ${fmt(strat.capitalLimit)}</span>
        </div>
        <div style={{ height: 6, background: 'var(--surface2)', borderRadius: 999, overflow: 'hidden', marginBottom: 10 }}>
          <div style={{
            height: '100%', width: `${pct}%`,
            background: pct > 85 ? 'var(--down)' : tweaks.accent,
            borderRadius: 999, transition: 'width 0.5s',
          }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 12, color: 'var(--text2)' }}>Limit</span>
          <input
            type="range" min={5000} max={100000} step={1000} value={localCap}
            onChange={e => setLocalCap(Number(e.target.value))}
            onMouseUp={() => onCapitalChange(strat.id, localCap)}
            style={{ flex: 1, accentColor: tweaks.accent, cursor: 'pointer' }}
          />
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 13, minWidth: 70, textAlign: 'right' }}>
            ${(localCap / 1000).toFixed(0)}k
          </span>
        </div>
      </div>

      {/* Runtime progress (only when running) */}
      {strat.running && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 12, color: 'var(--text2)' }}>
            <span>Runtime</span>
            <span style={{ fontFamily: 'DM Mono, monospace' }}>{fmtTime(strat.elapsed)} / {fmtTime(strat.runtime)}</span>
          </div>
          <div style={{ height: 4, background: 'var(--surface2)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${elapsedPct}%`, background: '#a78bfa', borderRadius: 999, transition: 'width 1s' }} />
          </div>
        </div>
      )}

      {/* Action button */}
      <button
        onClick={() => onToggle(strat.id)}
        style={{
          width: '100%', padding: '11px 0', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer',
          fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 14,
          background: strat.running ? 'var(--down-dim)' : 'var(--up-dim)',
          color: strat.running ? 'var(--down)' : 'var(--up)',
          transition: 'all 0.2s',
        }}
      >
        {strat.running ? '⏹ Stop Strategy' : '▶ Start Strategy'}
      </button>
    </div>
  );
}
