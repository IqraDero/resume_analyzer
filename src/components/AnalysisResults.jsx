import ScoreDisplay from './ScoreDisplay.jsx';
import KeywordMatching from './KeywordMatching.jsx';
import FeedbackSection from './FeedbackSection.jsx';

export default function AnalysisResults({ analysis }) {
  if (!analysis) return null;

  return (
    <div className="space-y-5">
      <div className="grid lg:grid-cols-[280px_1fr] gap-5">
        <ScoreDisplay score={analysis.score} />
        <KeywordMatching keywordAnalysis={analysis.keywordAnalysis} />
      </div>
      <FeedbackSection
        strengths={analysis.strengths}
        weaknesses={analysis.weaknesses}
        suggestions={analysis.suggestions}
      />
    </div>
  );
}
