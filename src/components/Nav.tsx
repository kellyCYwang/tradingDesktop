import { useState, useEffect } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import type { TabId, Tweaks } from '../types';

interface Props {
  tab: TabId;
  setTab: Dispatch<SetStateAction<TabId>>;
  dark: boolean;
  setDark: Dispatch<SetStateAction<boolean>>;
  agentOnline: boolean;
  setAgentOnline: Dispatch<SetStateAction<boolean>>;
  tweaks: Tweaks;
  settingsOpen: boolean;
  setSettingsOpen: Dispatch<SetStateAction<boolean>>;
}

function LiveClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const mkt = time.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'America/New_York',
  });
  return <span>NY {mkt}</span>;
}

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'portfolio',  label: 'Portfolio',  icon: '◈' },
  { id: 'strategies', label: 'Strategies', icon: '⚡' },
  { id: 'analytics',  label: 'Analytics',  icon: '◎' },
];

export default function Nav({ tab, setTab, dark, setDark, agentOnline, setAgentOnline, tweaks, settingsOpen, setSettingsOpen }: Props) {
  return (
    <nav style={{
      background: 'var(--surface)', borderBottom: '1px solid var(--border)',
      height: 58, display: 'flex', alignItems: 'center', paddingLeft: 24, paddingRight: 24,
      position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 0 var(--border)',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 36 }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8, background: tweaks.accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ color: 'white', fontSize: 14, fontWeight: 700 }}>α</span>
        </div>
        <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.3px' }}>TradingAgent</span>
        <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'DM Mono, monospace', marginLeft: 4 }}>IBKR</span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, flex: 1 }}>
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '7px 18px', border: 'none', background: 'none', cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif', fontWeight: tab === t.id ? 600 : 400, fontSize: 14,
              color: tab === t.id ? 'var(--text)' : 'var(--text2)',
              borderBottom: `2px solid ${tab === t.id ? tweaks.accent : 'transparent'}`,
              transition: 'all 0.15s', borderRadius: 0,
              display: 'flex', alignItems: 'center', gap: 7,
            }}
          >
            <span style={{ fontSize: 12, opacity: 0.7 }}>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Right controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'var(--text2)' }}>
          <LiveClock />
        </div>

        <button
          onClick={() => setDark(d => !d)}
          title="Toggle dark mode"
          style={{
            width: 32, height: 32, borderRadius: '50%', border: '1px solid var(--border)',
            background: 'var(--surface2)', cursor: 'pointer', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 15, transition: 'all 0.2s', flexShrink: 0,
          }}
        >
          {dark ? '☀️' : '🌙'}
        </button>

        <button
          onClick={() => setSettingsOpen(o => !o)}
          title="Settings"
          style={{
            width: 32, height: 32, borderRadius: '50%', border: '1px solid var(--border)',
            background: settingsOpen ? 'var(--surface2)' : 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 15, transition: 'all 0.2s', flexShrink: 0,
          }}
        >
          ⚙️
        </button>

        <div
          onClick={() => setAgentOnline(v => !v)}
          title="Click to toggle agent"
          style={{
            display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer',
            padding: '5px 12px', borderRadius: 999,
            background: agentOnline ? 'var(--up-dim)' : 'var(--surface2)',
            border: `1px solid ${agentOnline ? 'rgba(0,200,150,0.25)' : 'var(--border)'}`,
            fontSize: 12, fontWeight: 500,
            color: agentOnline ? 'var(--up)' : 'var(--text3)',
            transition: 'all 0.2s',
          }}
        >
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: agentOnline ? 'var(--up)' : 'var(--text3)',
            animation: agentOnline ? 'pulse 2s infinite' : 'none',
            display: 'inline-block',
          }} />
          {agentOnline ? 'Agent Online' : 'Agent Offline'}
        </div>
      </div>
    </nav>
  );
}
