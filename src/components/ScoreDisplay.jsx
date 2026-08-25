function interpretScore(score) {
  if (score >= 90) return { label: 'Excellent', color: 'var(--color-good)' };
  if (score >= 80) return { label: 'Very Good', color: 'var(--color-good)' };
  if (score >= 70) return { label: 'Good', color: 'var(--color-cyan)' };
  if (score >= 60) return { label: 'Needs Improvement', color: 'var(--color-warn)' };
  return { label: 'Needs Major Improvement', color: 'var(--color-bad)' };
}

export default function ScoreDisplay({ score }) {
  const { label, color } = interpretScore(score);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="rounded-xl border border-line bg-surface p-6 flex flex-col items-center text-center">
      <h3 className="font-display font-semibold text-lg self-start mb-4">Resume Score</h3>
      <div className="relative w-36 h-36">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          <circle cx="60" cy="60" r={radius} fill="none" stroke="var(--color-line)" strokeWidth="10" />
          <circle
            cx="60" cy="60" r={radius} fill="none"
            stroke={color} strokeWidth="10" strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.8s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-semibold text-3xl text-ink">{score}</span>
          <span className="text-xs font-mono text-ink-soft">/ 100</span>
        </div>
      </div>
      <span
        className="mt-4 text-sm font-semibold rounded-full px-3 py-1"
        style={{ color, backgroundColor: 'color-mix(in srgb, ' + color + ' 14%, white)' }}
      >
        {label}
      </span>
    </div>
  );
}
