import type { Ticker, Holding, Trade, Strategy } from '../types';

export const TICKERS: Ticker[] = [
  { sym: 'AAPL',  name: 'Apple Inc.',        sector: 'Tech'   },
  { sym: 'MSFT',  name: 'Microsoft Corp.',   sector: 'Tech'   },
  { sym: 'NVDA',  name: 'NVIDIA Corp.',      sector: 'Tech'   },
  { sym: 'SPY',   name: 'SPDR S&P 500 ETF', sector: 'ETF'    },
  { sym: 'TSLA',  name: 'Tesla Inc.',        sector: 'Auto'   },
  { sym: 'AMZN',  name: 'Amazon.com Inc.',   sector: 'Retail' },
  { sym: 'GOOGL', name: 'Alphabet Inc.',     sector: 'Tech'   },
];

export function seedPrices(): Record<string, number> {
  return {
    AAPL: 184.52, MSFT: 412.30, NVDA: 875.40,
    SPY: 521.80,  TSLA: 178.90, AMZN: 198.45, GOOGL: 172.60,
  };
}

export function generateEquityCurve(): { t: number; v: number }[] {
  const pts: { t: number; v: number }[] = [];
  let v = 100000;
  const now = Date.now();
  for (let i = 90; i >= 0; i--) {
    v += (Math.random() - 0.44) * 1200;
    pts.push({ t: now - i * 86400000, v: Math.max(v, 85000) });
  }
  return pts;
}

export function generateTrades(): Trade[] {
  const trades: Trade[] = [];
  const sides: Array<'BUY' | 'SELL'> = ['BUY', 'SELL'];
  const prices = seedPrices();
  const now = Date.now();
  for (let i = 0; i < 40; i++) {
    const sym = TICKERS[Math.floor(Math.random() * TICKERS.length)].sym;
    const side = sides[Math.floor(Math.random() * 2)];
    const qty = [10, 20, 50, 100][Math.floor(Math.random() * 4)];
    const price = prices[sym] * (0.97 + Math.random() * 0.06);
    const pnl = (Math.random() - 0.42) * 800;
    trades.push({
      id: i, sym, side, qty,
      price: price.toFixed(2),
      pnl: pnl.toFixed(2),
      time: new Date(now - i * 3600000 * (1 + Math.random())).toISOString(),
      strategy: 'MA Crossover',
    });
  }
  return trades;
}

export const EQUITY_CURVE = generateEquityCurve();
export const TRADES_LOG = generateTrades();

export const INITIAL_HOLDINGS: Holding[] = [
  { sym: 'AAPL', name: 'Apple Inc.',      qty: 150, avgCost: 171.20 },
  { sym: 'MSFT', name: 'Microsoft Corp.', qty: 60,  avgCost: 398.50 },
  { sym: 'NVDA', name: 'NVIDIA Corp.',    qty: 40,  avgCost: 820.00 },
  { sym: 'SPY',  name: 'SPDR S&P 500',   qty: 100, avgCost: 508.30 },
  { sym: 'TSLA', name: 'Tesla Inc.',      qty: 80,  avgCost: 190.40 },
];

export const INITIAL_STRATEGIES: Strategy[] = [
  {
    id: 1, name: 'MA Crossover — AAPL', desc: '20/50 EMA crossover on 1-min bars',
    symbol: 'AAPL', running: true, capitalLimit: 25000, capitalUsed: 18420,
    runtime: 14400, elapsed: 8340, pnlToday: 342.80, trades: 12, winRate: 0.67,
  },
  {
    id: 2, name: 'MA Crossover — SPY', desc: '50/200 SMA crossover on 5-min bars',
    symbol: 'SPY', running: false, capitalLimit: 50000, capitalUsed: 0,
    runtime: 21600, elapsed: 0, pnlToday: 0, trades: 0, winRate: null,
  },
  {
    id: 3, name: 'MA Crossover — NVDA', desc: '10/30 EMA crossover on 1-min bars',
    symbol: 'NVDA', running: true, capitalLimit: 30000, capitalUsed: 26800,
    runtime: 7200, elapsed: 5220, pnlToday: -128.40, trades: 8, winRate: 0.38,
  },
];
