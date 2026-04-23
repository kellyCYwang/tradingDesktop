import { useState, useEffect, useRef } from 'react';
import { TRADES_LOG, EQUITY_CURVE } from '../../data/mock';
import { fmt } from '../../utils/format';
import EquityChart from '../charts/EquityChart';

const TOP_STATS = [
  { label: 'Total Return',  value: '+14.2%', color: 'var(--up)'   },
  { label: 'Sharpe Ratio',  value: '1.84',   color: undefined      },
  { label: 'Max Drawdown',  value: '-8.3%',  color: 'var(--down)' },
  { label: 'Win Rate',      value: '61.4%',  color: undefined      },
];

const PERF_STATS = [
  { label: 'Avg Win',       value: '+$284' },
  { label: 'Avg Loss',      value: '-$181' },
  { label: 'Profit Factor', value: '1.72'  },
  { label: 'Total Trades',  value: '247'   },
];

const MONTHLY = [
  { m: 'Jan', v: 4.2  },
  { m: 'Feb', v: -1.8 },
  { m: 'Mar', v: 6.1  },
  { m: 'Apr', v: 3.7  },
];

export default function AnalyticsTab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [chartWidth, setChartWidth] = useState(800);

  useEffect(() => {
    const update = () => {
      if (containerRef.current) setChartWidth(containerRef.current.offsetWidth);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Top stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {TOP_STATS.map((s, i) => (
          <div key={i} style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', padding: '18px 22px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 11, color: 'var(--text2)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 26, fontWeight: 600, color: s.color ?? 'var(--text)' }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Equity curve */}
      <div ref={containerRef} style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', border: '1px solid var(--border)', padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Equity Curve</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>90-day portfolio value</div>
          </div>
          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 13, color: 'var(--up)', fontWeight: 500 }}>
            +$14,218 (+14.2%)
          </div>
        </div>
        <EquityChart data={EQUITY_CURVE} width={chartWidth - 48} height={240} />
      </div>

      {/* Metrics + trade log */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Performance metrics */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', border: '1px solid var(--border)', padding: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Performance Metrics</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {PERF_STATS.map((s, i) => (
              <div key={i} style={{ background: 'var(--surface2)', borderRadius: 'var(--radius-sm)', padding: '12px 16px' }}>
                <div style={{ fontSize: 10, color: 'var(--text3)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 18, fontWeight: 500 }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Monthly P&L bars */}
          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginBottom: 12 }}>Monthly P&L</div>
            {MONTHLY.map(({ m, v }) => (
              <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 11, color: 'var(--text2)', width: 28 }}>{m}</span>
                <div style={{ flex: 1, height: 8, background: 'var(--surface2)', borderRadius: 999, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.abs(v) * 10}%`, background: v >= 0 ? 'var(--up)' : 'var(--down)', borderRadius: 999 }} />
                </div>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, color: v >= 0 ? 'var(--up)' : 'var(--down)', width: 44, textAlign: 'right' }}>
                  {v >= 0 ? '+' : ''}{v}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Trade log */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', border: '1px solid var(--border)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 600, fontSize: 15 }}>Trade Log</div>
          <div style={{ overflowY: 'auto', flex: 1, maxHeight: 380 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: 'var(--surface2)', position: 'sticky', top: 0 }}>
                  {['Time', 'Sym', 'Side', 'Qty', 'Price', 'P&L'].map((h, i) => (
                    <th key={i} style={{
                      padding: '8px 14px', textAlign: i >= 3 ? 'right' : 'left',
                      fontSize: 10, fontWeight: 600, color: 'var(--text2)',
                      letterSpacing: '0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TRADES_LOG.map(t => (
                  <tr key={t.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '9px 14px', color: 'var(--text3)', fontSize: 11, whiteSpace: 'nowrap', fontFamily: 'DM Mono, monospace' }}>
                      {new Date(t.time).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </td>
                    <td style={{ padding: '9px 14px', fontWeight: 600 }}>{t.sym}</td>
                    <td style={{ padding: '9px 14px' }}>
                      <span style={{
                        padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                        background: t.side === 'BUY' ? 'var(--up-dim)' : 'var(--down-dim)',
                        color: t.side === 'BUY' ? 'var(--up)' : 'var(--down)',
                      }}>{t.side}</span>
                    </td>
                    <td style={{ padding: '9px 14px', textAlign: 'right', fontFamily: 'DM Mono, monospace' }}>{t.qty}</td>
                    <td style={{ padding: '9px 14px', textAlign: 'right', fontFamily: 'DM Mono, monospace' }}>${t.price}</td>
                    <td style={{ padding: '9px 14px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontWeight: 500, color: Number(t.pnl) >= 0 ? 'var(--up)' : 'var(--down)' }}>
                      {Number(t.pnl) >= 0 ? '+' : '-'}${fmt(Math.abs(Number(t.pnl)))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
