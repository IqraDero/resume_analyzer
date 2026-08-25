import { Check, X } from 'lucide-react';

export default function KeywordMatching({ keywordAnalysis }) {
  const { matched = [], missing = [], matchPercentage = 0 } = keywordAnalysis || {};

  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display font-semibold text-lg">Keyword Matching</h3>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-ink-soft">Keyword Match</span>
          <span className="font-display font-semibold text-cyan text-lg">{matchPercentage}%</span>
        </div>
      </div>

      <div className="h-2 rounded-full bg-line overflow-hidden mb-6">
        <div
          className="h-full rounded-full bg-cyan transition-all duration-700"
          style={{ width: `${Math.min(100, Math.max(0, matchPercentage))}%` }}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <h4 className="text-xs font-mono uppercase tracking-wide text-good mb-3">Matching Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {matched.length === 0 && <p className="text-sm text-ink-soft">None found yet.</p>}
            {matched.map((kw) => (
              <span key={kw} className="inline-flex items-center gap-1 rounded-full bg-good-dim text-good text-xs font-mono px-2.5 py-1">
                <Check size={12} /> {kw}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-mono uppercase tracking-wide text-bad mb-3">Missing Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {missing.length === 0 && <p className="text-sm text-ink-soft">Nothing missing — nice work.</p>}
            {missing.map((kw) => (
              <span key={kw} className="inline-flex items-center gap-1 rounded-full bg-bad-dim text-bad text-xs font-mono px-2.5 py-1">
                <X size={12} /> {kw}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
