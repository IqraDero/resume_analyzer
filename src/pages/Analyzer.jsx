import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import ResumeUploader from '../components/ResumeUploader.jsx';
import ResumePreview from '../components/ResumePreview.jsx';
import JobDescription from '../components/JobDescription.jsx';
import AnalysisResults from '../components/AnalysisResults.jsx';
import LoadingState from '../components/LoadingState.jsx';
import Chatbot from '../components/Chatbot.jsx';
import { parseResumeFile } from '../services/resumeParser.js';
import { analyzeResume } from '../services/aiService.js';
import { MOCK_CHAT_SUGGESTIONS } from '../data/mockData.js';

// NOTE — Phase 2: resume upload/parsing is now real (services/resumeParser.js).
// AI analysis and the chatbot still use temporary mock data and simulated
// delays until Phase 3 & 4 wire in the real AI API.

export default function Analyzer() {
  const [resumeFile, setResumeFile] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [parsing, setParsing] = useState(false);
  const [resumeText, setResumeText] = useState('');
  const [parsedResume, setParsedResume] = useState(null);

  const [jobDescription, setJobDescription] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [analysisError, setAnalysisError] = useState(null);

  const [chatMessages, setChatMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState(null);

  async function handleFileSelected(file, error) {
    setFileError(error || null);
    setResumeFile(file);
    setAnalysis(null);
    setParsedResume(null);
    setResumeText('');
    if (!file) return;

    setParsing(true);
    try {
      const { text, parsed } = await parseResumeFile(file);
      setResumeText(text);
      setParsedResume(parsed);
    } catch (err) {
      setFileError(err.message || 'Unable to read this resume. Please try another file.');
      setResumeFile(null);
    } finally {
      setParsing(false);
    }
  }

  function handleFileRemoved() {
    setResumeFile(null);
    setParsedResume(null);
    setResumeText('');
    setAnalysis(null);
    setFileError(null);
  }

  async function handleAnalyze() {
  if (!parsedResume || !resumeText.trim() || !jobDescription.trim()) {
    return;
  }

  setAnalysisError(null);
  setAnalysis(null);
  setAnalyzing(true);

  try {
    const result = await analyzeResume(
      resumeText,
      parsedResume,
      jobDescription
    );

    setAnalysis(result);
  } catch (error) {
    console.error('Resume analysis failed:', error);

    setAnalysisError(
      error.message || 'Unable to analyze your resume. Please try again.'
    );
  } finally {
    setAnalyzing(false);
  }
}

  function handleChatSend(text) {
    setChatError(null);
    setChatMessages((prev) => [...prev, { role: 'user', content: text }]);
    setChatLoading(true);
    // Simulated chatbot response — Phase 4 replaces this with services/aiService.js
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Here's a placeholder response for "${text}". Once the real AI API is connected, this will give personalized suggestions based on your actual resume and job description.`,
        },
      ]);
      setChatLoading(false);
    }, 1000);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-8">
        <span className="text-xs font-mono uppercase tracking-wide text-blue">analyzer</span>
        <h1 className="mt-1 text-3xl font-semibold">Analyze Your Resume</h1>
        <p className="mt-2 text-ink-soft max-w-xl">
          Upload a resume, add a job description, and get an AI-powered score, feedback, and keyword match.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="space-y-6">
          <ResumeUploader
            file={resumeFile}
            error={fileError}
            disabled={parsing}
            onFileSelected={handleFileSelected}
            onFileRemoved={handleFileRemoved}
          />

          {parsing && <LoadingState label="Reading your resume..." />}
          {!parsing && parsedResume && <ResumePreview resume={parsedResume} />}
        </div>

        <div className="space-y-6">
          <JobDescription
            value={jobDescription}
            onChange={setJobDescription}
            onAnalyze={handleAnalyze}
            canAnalyze={Boolean(parsedResume && jobDescription.trim())}
            loading={analyzing}
          />

          {!parsedResume && (
            <div className="rounded-xl border border-dashed border-line-strong p-6 text-center text-sm text-ink-soft">
              Upload a resume to unlock analysis.
            </div>
          )}
        </div>
      </div>

      <div className="mt-10">
        {analyzing && <LoadingState label="AI is analyzing your resume..." />}

        {analysisError && (
          <div className="flex items-start gap-2 text-sm text-bad bg-bad-dim rounded-md px-4 py-3">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{analysisError}</span>
          </div>
        )}

        {!analyzing && analysis && <AnalysisResults analysis={analysis} />}
      </div>

      <Chatbot
        messages={chatMessages}
        onSend={handleChatSend}
        loading={chatLoading}
        error={chatError}
        suggestions={MOCK_CHAT_SUGGESTIONS}
        disabled={!parsedResume}
        disabledReason="Upload and parse a resume to start chatting with the AI assistant."
      />
    </div>
  );
}
