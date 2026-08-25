import { CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';

export default function FeedbackSection({ strengths = [], weaknesses = [], suggestions = [] }) {
  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div className="rounded-xl border border-line bg-surface p-6">
        <h3 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
          <CheckCircle2 size={18} className="text-good" /> Strengths
        </h3>
        <ul className="space-y-2.5 text-sm">
          {strengths.map((s, i) => (
            <li key={i} className="flex items-start gap-2 text-ink-soft">
              <span className="text-good mt-0.5">✓</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-line bg-surface p-6">
        <h3 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
          <AlertTriangle size={18} className="text-warn" /> Weaknesses
        </h3>
        <div className="space-y-4">
          {weaknesses.map((w, i) => (
            <div key={i}>
              <p className="text-sm font-semibold text-ink">{w.title}</p>
              <p className="text-sm text-ink-soft mt-0.5">{w.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface p-6 lg:col-span-2">
        <h3 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
          <Lightbulb size={18} className="text-blue" /> Improvement Suggestions
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {suggestions.map((sug, i) => (
            <div key={i} className="rounded-lg bg-blue-dim/60 border border-blue-dim p-4">
              <p className="text-sm font-semibold text-ink">{sug.title}</p>
              <p className="text-sm text-ink-soft mt-1">{sug.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
