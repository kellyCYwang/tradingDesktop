export interface Ticker {
  sym: string;
  name: string;
  sector: string;
}

export interface Holding {
  sym: string;
  name: string;
  qty: number;
  avgCost: number;
}

export interface HoldingComputed extends Holding {
  price: number;
  mktVal: number;
  pnl: number;
  pnlPct: number;
}

export interface Trade {
  id: number;
  sym: string;
  side: 'BUY' | 'SELL';
  qty: number;
  price: string;
  pnl: string;
  time: string;
  strategy: string;
}

export interface Strategy {
  id: number;
  name: string;
  desc: string;
  symbol: string;
  running: boolean;
  capitalLimit: number;
  capitalUsed: number;
  runtime: number;
  elapsed: number;
  pnlToday: number;
  trades: number;
  winRate: number | null;
}

export interface Tweaks {
  accent: string;
  compactMode: boolean;
  showPnlPct: boolean;
}

export type Prices = Record<string, number>;

export type TabId = 'portfolio' | 'strategies' | 'analytics';
