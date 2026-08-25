export default function JobDescription({ value, onChange, onAnalyze, canAnalyze, loading }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="flex items-center justify-between mb-2">
        <label htmlFor="job-description" className="font-display font-semibold text-lg">
          Job Description
        </label>
        <span className="text-xs font-mono text-ink-soft">{value.length.toLocaleString()} chars</span>
      </div>
      <p className="text-sm text-ink-soft mb-3">
        Paste the job description you're targeting so we can match keywords and tailor feedback.
      </p>

      <textarea
        id="job-description"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the job description here..."
        rows={10}
        className="w-full resize-y rounded-lg border border-line-strong bg-paper p-3 text-sm text-ink placeholder:text-ink-soft/70 focus-ring focus:border-blue"
      />

      <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
        <button
          type="button"
          onClick={() => onChange('')}
          disabled={!value || loading}
          className="text-sm font-medium text-ink-soft hover:text-bad transition-colors disabled:opacity-40 focus-ring rounded"
        >
          Clear
        </button>

        <button
          type="button"
          onClick={onAnalyze}
          disabled={!canAnalyze || loading}
          className="inline-flex items-center gap-2 rounded-md bg-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-ring"
        >
          {loading ? 'Analyzing…' : 'Analyze Resume'}
        </button>
      </div>

      {!value && (
        <p className="mt-3 text-xs text-ink-soft">
          Keyword matching requires a job description — paste one above to unlock the full analysis.
        </p>
      )}
    </div>
  );
}
