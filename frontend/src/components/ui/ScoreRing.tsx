interface ScoreRingProps {
  score: number;
  size?: number;
}

function color(score: number) {
  if (score >= 80) return '#10b981'; // emerald-500
  if (score >= 60) return '#6366f1'; // brand indigo-500
  if (score >= 40) return '#f59e0b'; // amber-500
  return '#ef4444';                  // red-500
}

export default function ScoreRing({ score, size = 56 }: ScoreRingProps) {
  const stroke = 4;
  const r = (size - stroke * 2) / 2;
  const circ = r * 2 * Math.PI;
  const offset = circ - (score / 100) * circ;
  const c = color(score);
  const cx = size / 2;

  return (
    <div className="relative inline-flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={cx} cy={cx} r={r} stroke="#e2e8f0" strokeWidth={stroke} fill="none" />
        <circle
          cx={cx} cy={cx} r={r}
          stroke={c} strokeWidth={stroke} fill="none"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <span className="absolute text-xs font-bold" style={{ color: c, fontSize: size < 44 ? 10 : 13 }}>
        {score}
      </span>
    </div>
  );
}
