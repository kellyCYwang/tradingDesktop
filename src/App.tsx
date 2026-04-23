import { useState, useEffect } from 'react';
import type { TabId, Tweaks } from './types';
import { TICKERS, seedPrices } from './data/mock';
import Nav from './components/Nav';
import PortfolioTab from './components/portfolio/PortfolioTab';
import StrategiesTab from './components/strategies/StrategiesTab';
import AnalyticsTab from './components/analytics/AnalyticsTab';

const TWEAK_DEFAULTS: Tweaks = {
  accent: '#00c896',
  compactMode: false,
  showPnlPct: true,
};

export default function App() {
  const [tab, setTab] = useState<TabId>(() => (localStorage.getItem('ibkr_tab') as TabId) ?? 'portfolio');
  const [prices, setPrices] = useState(seedPrices);
  const [agentOnline, setAgentOnline] = useState(true);
  const [dark, setDark] = useState(() => localStorage.getItem('ibkr_dark') === 'true');
  const [tweaks, setTweaks] = useState<Tweaks>(TWEAK_DEFAULTS);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('ibkr_dark', String(dark));
  }, [dark]);

  useEffect(() => {
    localStorage.setItem('ibkr_tab', tab);
  }, [tab]);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', tweaks.accent);
    document.documentElement.style.setProperty('--up', tweaks.accent);
    document.documentElement.style.setProperty('--up-dim', tweaks.accent + '18');
  }, [tweaks.accent]);

  // Simulate live price ticks
  useEffect(() => {
    const id = setInterval(() => {
      setPrices(prev => {
        const sym = TICKERS[Math.floor(Math.random() * TICKERS.length)].sym;
        return { ...prev, [sym]: prev[sym] * (1 + (Math.random() - 0.5) * 0.002) };
      });
    }, 800);
    return () => clearInterval(id);
  }, []);

  const setTweak = (updates: Partial<Tweaks>) => {
    setTweaks(prev => ({ ...prev, ...updates }));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Nav
        tab={tab}
        setTab={setTab}
        dark={dark}
        setDark={setDark}
        agentOnline={agentOnline}
        setAgentOnline={setAgentOnline}
        tweaks={tweaks}
        settingsOpen={settingsOpen}
        setSettingsOpen={setSettingsOpen}
      />

      <main style={{ flex: 1, overflow: 'auto' }}>
        {tab === 'portfolio'  && <PortfolioTab  prices={prices} />}
        {tab === 'strategies' && <StrategiesTab tweaks={tweaks} />}
        {tab === 'analytics'  && <AnalyticsTab />}
      </main>

      {/* Settings / Tweaks panel */}
      {settingsOpen && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 9999,
          background: 'var(--surface)', borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)',
          padding: 20, width: 240, display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Settings</div>

          <div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 8 }}>Accent Color</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {['#00c896', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'].map(c => (
                <div
                  key={c}
                  onClick={() => setTweak({ accent: c })}
                  style={{
                    width: 26, height: 26, borderRadius: '50%', background: c, cursor: 'pointer',
                    border: tweaks.accent === c ? '2px solid var(--text)' : '2px solid transparent',
                    transition: 'border-color 0.15s',
                  }}
                />
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 8 }}>Compact Mode</div>
            <div
              onClick={() => setTweak({ compactMode: !tweaks.compactMode })}
              style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
            >
              <div style={{
                width: 36, height: 20, borderRadius: 999, transition: 'background 0.2s', position: 'relative',
                background: tweaks.compactMode ? tweaks.accent : 'var(--border)',
              }}>
                <div style={{
                  position: 'absolute', top: 2, left: tweaks.compactMode ? 18 : 2,
                  width: 16, height: 16, borderRadius: '50%', background: 'white',
                  transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                }} />
              </div>
              <span style={{ fontSize: 13 }}>{tweaks.compactMode ? 'On' : 'Off'}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
