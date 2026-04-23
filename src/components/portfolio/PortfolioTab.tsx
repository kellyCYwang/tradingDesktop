import { useState } from 'react';
import type { Prices } from '../../types';
import { INITIAL_HOLDINGS, TICKERS, TRADES_LOG, seedPrices } from '../../data/mock';
import { fmt, fmtDate } from '../../utils/format';
import MiniSparkline from '../charts/MiniSparkline';

interface Props {
  prices: Prices;
}

export default function PortfolioTab({ prices }: Props) {
  const holdings = INITIAL_HOLDINGS.map(h => {
    const price = prices[h.sym] ?? h.avgCost;
    const mktVal = price * h.qty;
    const cost = h.avgCost * h.qty;
    const pnl = mktVal - cost;
    const pnlPct = (pnl / cost) * 100;
    return { ...h, price, mktVal, pnl, pnlPct };
  });

  const totalVal  = holdings.reduce((s, h) => s + h.mktVal, 0);
  const totalPnl  = holdings.reduce((s, h) => s + h.pnl, 0);
  const totalPnlPct = (totalPnl / (totalVal - totalPnl)) * 100;
  const dayPnl    = totalVal * 0.00412;

  const [sparkData] = useState(() => {
    const base = seedPrices();
    const d: Record<string, number[]> = {};
    TICKERS.forEach(t => {
      d[t.sym] = Array.from({ length: 20 }, () => base[t.sym] * (0.97 + Math.random() * 0.06));
    });
    return d;
  });

  const recentTrades = TRADES_LOG.slice(0, 8);

  const heroCards = [
    { label: 'Portfolio Value', value: `$${fmt(totalVal)}`,                           sub: null as string | null, up: null as boolean | null, big: true  },
    { label: 'Total P&L',       value: `${totalPnl >= 0 ? '+' : '-'}$${fmt(Math.abs(totalPnl))}`, sub: `${totalPnlPct >= 0 ? '+' : ''}${fmt(totalPnlPct)}%`, up: totalPnl >= 0, big: false },
    { label: "Today's P&L",     value: `${dayPnl >= 0 ? '+' : '-'}$${fmt(Math.abs(dayPnl))}`,     sub: `${dayPnl >= 0 ? '+' : ''}${fmt((dayPnl / totalVal) * 100)}%`,     up: dayPnl >= 0,   big: false },
    { label: 'Cash Available',  value: '$24,318.50',                                  sub: 'Buying power: $97,274',                                       up: null,          big: false },
  ];

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Hero stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 16 }}>
        {heroCards.map((card, i) => (
          <div key={i} style={{
            background: 'var(--surface)', borderRadius: 'var(--radius)',
            padding: '20px 24px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)',
          }}>
            <div style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 500, marginBottom: 6 }}>{card.label}</div>
            <div style={{
              fontSize: card.big ? 28 : 24, fontWeight: 700, letterSpacing: '-0.5px',
              color: card.up == null ? 'var(--text)' : card.up ? 'var(--up)' : 'var(--down)',
            }}>
              {card.value}
            </div>
            {card.sub && (
              <div style={{ fontSize: 12, color: card.up ? 'var(--up)' : 'var(--down)', marginTop: 4 }}>
                {card.sub}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Holdings table + recent trades */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 16 }}>
        {/* Holdings */}
        <div style={{
          background: 'var(--surface)', borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow)', border: '1px solid var(--border)', overflow: 'hidden',
        }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 600, fontSize: 15 }}>Holdings</span>
            <span style={{ fontSize: 12, color: 'var(--text2)' }}>{holdings.length} positions</span>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                {['Symbol', 'Price', 'Qty', 'Mkt Value', 'P&L', '7D', ''].map((h, i) => (
                  <th key={i} style={{
                    padding: '10px 20px', textAlign: i >= 1 ? 'right' : 'left',
                    fontSize: 11, fontWeight: 600, color: 'var(--text2)',
                    letterSpacing: '0.05em', textTransform: 'uppercase',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {holdings.map((h, i) => (
                <tr key={h.sym} style={{ borderBottom: i < holdings.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{ padding: '14px 20px' }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{h.sym}</div>
                    <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>{h.name}</div>
                  </td>
                  <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontSize: 14 }}>${fmt(h.price)}</td>
                  <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontSize: 14 }}>{h.qty}</td>
                  <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontSize: 14 }}>${fmt(h.mktVal)}</td>
                  <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 13, fontWeight: 500, color: h.pnl >= 0 ? 'var(--up)' : 'var(--down)' }}>
                      {h.pnl >= 0 ? '+' : '-'}${fmt(Math.abs(h.pnl))}
                    </div>
                    <div style={{ fontSize: 11, color: h.pnl >= 0 ? 'var(--up)' : 'var(--down)' }}>
                      {h.pnlPct >= 0 ? '+' : ''}{fmt(h.pnlPct)}%
                    </div>
                  </td>
                  <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                    <MiniSparkline data={sparkData[h.sym] ?? []} color={h.pnl >= 0 ? '#00c896' : '#ef4444'} />
                  </td>
                  <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                    <div style={{
                      display: 'inline-block', padding: '3px 10px', borderRadius: 6,
                      background: h.pnl >= 0 ? 'var(--up-dim)' : 'var(--down-dim)',
                      color: h.pnl >= 0 ? 'var(--up)' : 'var(--down)',
                      fontSize: 11, fontWeight: 500,
                    }}>
                      {h.pnl >= 0 ? '▲' : '▼'} {Math.abs(h.pnlPct).toFixed(2)}%
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent trades feed */}
        <div style={{
          background: 'var(--surface)', borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow)', border: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column',
        }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 15 }}>Recent Trades</span>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--up)', animation: 'pulse 2s infinite', display: 'inline-block' }} />
            <span style={{ fontSize: 11, color: 'var(--text2)', marginLeft: 'auto' }}>Live</span>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', maxHeight: 420 }}>
            {recentTrades.map((t, i) => (
              <div key={t.id} style={{
                padding: '12px 20px',
                borderBottom: i < recentTrades.length - 1 ? '1px solid var(--border)' : 'none',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: t.side === 'BUY' ? 'var(--up-dim)' : 'var(--down-dim)',
                  color: t.side === 'BUY' ? 'var(--up)' : 'var(--down)',
                  fontSize: 11, fontWeight: 700,
                }}>
                  {t.side}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>
                    {t.sym} <span style={{ color: 'var(--text2)', fontWeight: 400 }}>×{t.qty}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{fmtDate(t.time)}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 13 }}>${t.price}</div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: Number(t.pnl) >= 0 ? 'var(--up)' : 'var(--down)' }}>
                    {Number(t.pnl) >= 0 ? '+' : '-'}${fmt(Math.abs(Number(t.pnl)))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
