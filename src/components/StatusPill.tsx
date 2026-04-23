interface Props {
  running: boolean;
}

export default function StatusPill({ running }: Props) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 999,
      background: running ? 'var(--up-dim)' : 'var(--surface2)',
      color: running ? 'var(--up)' : 'var(--text3)',
      fontSize: 12, fontWeight: 500,
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: running ? 'var(--up)' : 'var(--text3)',
        boxShadow: running ? '0 0 0 3px rgba(0,200,150,0.2)' : 'none',
        animation: running ? 'pulse 2s infinite' : 'none',
        display: 'inline-block',
      }} />
      {running ? 'Running' : 'Stopped'}
    </span>
  );
}
