import { useState } from "react";
import { AlertCircle } from "lucide-react";
import ResumeUploader from "../components/ResumeUploader.jsx";
import ResumePreview from "../components/ResumePreview.jsx";
import JobDescription from "../components/JobDescription.jsx";
import AnalysisResults from "../components/AnalysisResults.jsx";
import LoadingState from "../components/LoadingState.jsx";
import Chatbot from "../components/Chatbot.jsx";
import { parseResumeFile } from "../services/resumeParser.js";
import { analyzeResume, generateChatResponse } from "../services/aiService.js";


export default function Analyzer() {
  const [resumeFile, setResumeFile] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [parsing, setParsing] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [parsedResume, setParsedResume] = useState(null);

  const [jobDescription, setJobDescription] = useState("");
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
    setResumeText("");
    if (!file) return;

    setParsing(true);
    try {
      const { text, parsed } = await parseResumeFile(file);
      setResumeText(text);
      setParsedResume(parsed);
    } catch (err) {
      setFileError(
        err.message || "Unable to read this resume. Please try another file.",
      );
      setResumeFile(null);
    } finally {
      setParsing(false);
    }
  }

  function handleFileRemoved() {
    setResumeFile(null);
    setParsedResume(null);
    setResumeText("");
    setAnalysis(null);
    setFileError(null);
  }

 async function handleAnalyze() {
  if (!parsedResume || !resumeText || !jobDescription.trim()) return;

  setAnalysisError(null);
  setAnalyzing(true);

  try {
    const result = await analyzeResume(
      resumeText,
      parsedResume,
      jobDescription
    );

    setAnalysis(result);
  } catch (error) {
    console.error("Analysis error:", error);

    setAnalysisError(
      error?.message || "Unable to analyze the resume."
    );
  } finally {
    setAnalyzing(false);
  }
}

async function handleChatSend(text) {
  const messageText = text?.trim();

  if (!messageText || chatLoading) return;

  setChatError(null);

  const userMessage = {
    role: "user",
    content: messageText,
  };

  setChatMessages((prev) => [
    ...prev,
    userMessage,
  ]);

  setChatLoading(true);

  try {
    const response = await generateChatResponse(
      resumeText,
      parsedResume,
      jobDescription,
      analysis,
      chatMessages,
      messageText
    );

    setChatMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: response,
      },
    ]);
  } catch (error) {
    console.error("Chat error:", error);

    setChatError(
      error?.message || "Unable to generate AI response."
    );
  } finally {
    setChatLoading(false);
  }
}



  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-8">
        <span className="text-xs font-mono uppercase tracking-wide text-blue">
          analyzer
        </span>
        <h1 className="mt-1 text-3xl font-semibold">Analyze Your Resume</h1>
        <p className="mt-2 text-ink-soft max-w-xl">
          Upload a resume, add a job description, and get an AI-powered score,
          feedback, and keyword match.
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
  suggestions={[
    "How can I improve my resume?",
    "What skills am I missing for this job?",
    "Improve my professional summary",
    "How can I make my experience stronger?",
  ]}
  disabled={!parsedResume}
  disabledReason="Upload and parse a resume to start chatting with the AI assistant."
/>
    </div>
  );
}
