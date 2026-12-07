/**
 * Instrument-style semicircular gauge. 0–100 sweep, tick marks every 2,
 * labelled every 20, with the "hot" zone (≥80) inked in signal orange.
 * The needle eases out exponentially, like a damped instrument.
 */
export default function Gauge({
  value,
  size = 260,
  dark = true,
}: {
  value: number;
  size?: number;
  dark?: boolean;
}) {
  const w = 240;
  const h = 136;
  const cx = 120;
  const cy = 124;
  const r = 104;

  const pt = (v: number, rad: number) => {
    const a = Math.PI - (v / 100) * Math.PI;
    return [cx + rad * Math.cos(a), cy - rad * Math.sin(a)] as const;
  };

  const ticks = [];
  for (let v = 0; v <= 100; v += 2) {
    const major = v % 10 === 0;
    const [x1, y1] = pt(v, r);
    const [x2, y2] = pt(v, r - (major ? 12 : 6));
    ticks.push(
      <line
        key={v}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={v >= 80 ? '#FF5A1F' : dark ? 'rgba(243,240,232,0.42)' : 'rgba(18,17,16,0.4)'}
        strokeWidth={major ? 1.4 : 0.9}
      />,
    );
  }

  const labels = [0, 20, 40, 60, 80, 100].map((v) => {
    const [x, y] = pt(v, r - 24);
    return (
      <text
        key={v}
        x={x}
        y={y + 3}
        textAnchor="middle"
        className="lp-mono"
        fontSize="10"
        fill={v >= 80 ? (dark ? '#FF5A1F' : '#B23A0B') : dark ? 'rgba(243,240,232,0.66)' : 'rgba(18,17,16,0.7)'}
      >
        {v}
      </text>
    );
  });

  const [ax, ay] = pt(80, r + 7);
  const [bx, by] = pt(100, r + 7);
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" style={{ maxWidth: size }} aria-hidden>
      {/* hot-zone arc */}
      <path d={`M ${ax} ${ay} A ${r + 7} ${r + 7} 0 0 1 ${bx} ${by}`} stroke="#FF5A1F" strokeWidth="2" fill="none" />
      {ticks}
      {labels}
      {/* needle */}
      <g
        style={{
          transform: `rotate(${clamped * 1.8 - 90}deg)`,
          transformOrigin: `${cx}px ${cy}px`,
          transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <line x1={cx} y1={cy + 10} x2={cx} y2={cy - r + 36} stroke={dark ? '#F3F0E8' : '#121110'} strokeWidth="1.6" />
        <circle cx={cx} cy={cy - r + 36} r="2" fill="#FF5A1F" />
      </g>
      <circle cx={cx} cy={cy} r="5" fill={dark ? '#F3F0E8' : '#121110'} />
      <circle cx={cx} cy={cy} r="1.8" fill="#FF5A1F" />
    </svg>
  );
}
