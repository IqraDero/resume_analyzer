import { Loader2 } from 'lucide-react';

export default function LoadingState({ label = 'Loading…', compact = false }) {
  if (compact) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-ink-soft">
        <Loader2 size={14} className="animate-spin" /> {label}
      </span>
    );
  }

  return (
    <div className="scan-frame rounded-xl border border-line bg-surface p-10 flex flex-col items-center justify-center text-center">
      <Loader2 size={24} className="animate-spin text-blue mb-3" />
      <p className="text-sm font-medium text-ink">{label}</p>
    </div>
  );
}
