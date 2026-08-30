
import { CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';

export default function FeedbackSection({
  strengths = [],
  weaknesses = [],
  suggestions = [],
}) {
  return (
    <div className="grid lg:grid-cols-2 gap-5">

      {/* Strengths */}
      <div className="rounded-xl border border-line bg-surface p-6">
        <h3 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
          <CheckCircle2 size={18} className="text-good" />
          Strengths
        </h3>

        {strengths.length > 0 ? (
          <ul className="space-y-2.5 text-sm">
            {strengths.map((strength, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-ink-soft"
              >
                <span className="text-good mt-0.5">✓</span>
                <span>
                  {typeof strength === 'string'
                    ? strength
                    : strength?.detail ||
                      strength?.title ||
                      strength?.text ||
                      ''}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-ink-soft">
            No specific strengths were identified.
          </p>
        )}
      </div>

      {/* Weaknesses */}
      <div className="rounded-xl border border-line bg-surface p-6">
        <h3 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
          <AlertTriangle size={18} className="text-warn" />
          Weaknesses
        </h3>

        {weaknesses.length > 0 ? (
          <div className="space-y-3">
            {weaknesses.map((weakness, i) => (
              <div
                key={i}
                className="rounded-lg border border-line p-3"
              >
                {typeof weakness === 'string' ? (
                  <p className="text-sm text-ink-soft">
                    {weakness}
                  </p>
                ) : (
                  <>
                    <p className="text-sm font-semibold text-ink">
                      {weakness?.category ||
                        weakness?.title ||
                        'Area for improvement'}
                    </p>

                    <p className="text-sm text-ink-soft mt-1">
                      {weakness?.issue ||
                        weakness?.detail ||
                        weakness?.description ||
                        ''}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-soft">
            No specific weaknesses were identified.
          </p>
        )}
      </div>

      {/* Improvement Suggestions */}
      <div className="rounded-xl border border-line bg-surface p-6 lg:col-span-2">
        <h3 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
          <Lightbulb size={18} className="text-blue" />
          Improvement Suggestions
        </h3>

        {suggestions.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-4">
            {suggestions.map((suggestion, i) => (
              <div
                key={i}
                className="rounded-lg bg-blue-dim/60 border border-blue-dim p-4"
              >
                {typeof suggestion === 'string' ? (
                  <p className="text-sm text-ink-soft">
                    {suggestion}
                  </p>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-ink">
                        {suggestion?.category ||
                          suggestion?.title ||
                          'Improvement'}
                      </p>

                      {suggestion?.priority && (
                        <span className="text-xs font-mono text-ink-soft">
                          {suggestion.priority}
                        </span>
                      )}
                    </div>

                    {suggestion?.issue && (
                      <p className="text-sm text-ink-soft mt-1">
                        <span className="font-medium">Issue: </span>
                        {suggestion.issue}
                      </p>
                    )}

                    <p className="text-sm text-ink-soft mt-1">
                      {suggestion?.suggestion ||
                        suggestion?.detail ||
                        suggestion?.description ||
                        ''}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-soft">
            No improvement suggestions were generated.
          </p>
        )}
      </div>

    </div>
  );
}

