interface DataPoint {
  t: number;
  v: number;
}

interface Props {
  data: DataPoint[];
  width: number;
  height: number;
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function EquityChart({ data, width, height }: Props) {
  const min = Math.min(...data.map(d => d.v));
  const max = Math.max(...data.map(d => d.v));
  const range = max - min || 1;
  const pad = { top: 20, right: 20, bottom: 40, left: 70 };
  const W = width - pad.left - pad.right;
  const H = height - pad.top - pad.bottom;

  const pts = data.map((d, i) => [
    pad.left + (i / (data.length - 1)) * W,
    pad.top + (1 - (d.v - min) / range) * H,
  ]);

  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const areaD = `${pathD} L${pts[pts.length - 1][0]},${pad.top + H} L${pts[0][0]},${pad.top + H} Z`;

  const yLabels = Array.from({ length: 5 }, (_, i) => ({
    v: min + (range * i) / 4,
    y: pad.top + (1 - i / 4) * H,
  }));

  const xLabels: { label: string; x: number }[] = [];
  let lastMonth = -1;
  data.forEach((d, i) => {
    const mo = new Date(d.t).getMonth();
    if (mo !== lastMonth) {
      lastMonth = mo;
      xLabels.push({ label: MONTHS[mo], x: pad.left + (i / (data.length - 1)) * W });
    }
  });

  const isUp = data[data.length - 1].v >= data[0].v;
  const lineColor = isUp ? '#00c896' : '#ef4444';

  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={lineColor} stopOpacity={0.15} />
          <stop offset="100%" stopColor={lineColor} stopOpacity={0} />
        </linearGradient>
      </defs>

      {yLabels.map((t, i) => (
        <g key={i}>
          <line x1={pad.left} y1={t.y} x2={pad.left + W} y2={t.y} stroke="var(--border)" strokeWidth="1" />
          <text x={pad.left - 10} y={t.y + 4} textAnchor="end" fontSize="11" fill="var(--text3)" fontFamily="DM Mono, monospace">
            ${(t.v / 1000).toFixed(0)}k
          </text>
        </g>
      ))}

      <path d={areaD} fill="url(#eqGrad)" />
      <path d={pathD} fill="none" stroke={lineColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle
        cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]}
        r="4" fill={lineColor} stroke="white" strokeWidth="2"
      />

      {xLabels.map((l, i) => (
        <text key={i} x={l.x} y={pad.top + H + 20} textAnchor="middle" fontSize="11" fill="var(--text3)" fontFamily="DM Mono, monospace">
          {l.label}
        </text>
      ))}
    </svg>
  );
}
