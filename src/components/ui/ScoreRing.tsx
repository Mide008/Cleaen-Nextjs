'use client';

interface ScoreRingProps {
  score: number;
  size?: number;
}

export default function ScoreRing({ score, size = 120 }: ScoreRingProps) {
  const r = 45;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const grade = score >= 90 ? 'Excellent' : score >= 75 ? 'Great' : score >= 60 ? 'Good' : 'Fair';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <div className="score-ring" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" width={size} height={size}>
          <circle className="score-ring-bg" cx="50" cy="50" r={r} />
          <circle
            className="score-ring-fill"
            cx="50" cy="50" r={r}
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="score-text">
          <div className="score-number">{score}</div>
          <div className="score-label">Score</div>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 20, fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--green-primary)' }}>{grade}</div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>Top 18% globally</div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8 }}>+4 pts this week</div>
      </div>
    </div>
  );
}
