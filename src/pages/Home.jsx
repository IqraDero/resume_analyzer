import { Link } from 'react-router-dom';
import {
  UploadCloud, FileText, Sparkles, Target, Gauge, MessageSquareText,
  ArrowRight, ScanLine,
} from 'lucide-react';

const STEPS = [
  {
    n: '01',
    icon: UploadCloud,
    title: 'Upload Resume',
    body: 'Upload your PDF or DOCX resume.',
  },
  {
    n: '02',
    icon: FileText,
    title: 'Add Job Description',
    body: 'Paste the job description you want to target.',
  },
  {
    n: '03',
    icon: Sparkles,
    title: 'Get AI Insights',
    body: 'Receive a resume score, keyword analysis, feedback, and improvement suggestions.',
  },
];

const FEATURES = [
  {
    icon: FileText,
    title: 'Resume Parsing',
    body: 'Extract structured information from PDF and DOCX resumes.',
  },
  {
    icon: Sparkles,
    title: 'AI Analysis',
    body: 'Get personalized AI-powered resume feedback.',
  },
  {
    icon: Target,
    title: 'Keyword Matching',
    body: 'Compare your resume with a job description.',
  },
  {
    icon: Gauge,
    title: 'Resume Score',
    body: 'Get a score showing the overall quality and relevance of your resume.',
  },
  {
    icon: ScanLine,
    title: 'Personalized Feedback',
    body: 'Understand what needs improvement.',
  },
  {
    icon: MessageSquareText,
    title: 'AI Resume Assistant',
    body: 'Ask the AI chatbot questions about your resume.',
  },
];

export default function Home() {
  return (
    <div id="top">
      <Hero />
      <HowItWorks />
      <Features />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative border-b border-line overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3 py-1 text-xs font-mono uppercase tracking-wide text-ink-soft">
            <ScanLine size={14} className="text-cyan" />
            resume scan // ready
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-semibold leading-[1.08]">
            Make Your Resume<br />Stand Out With AI
          </h1>
          <p className="mt-5 text-lg text-ink-soft max-w-md">
            Upload your resume, compare it with a job description, and get personalized AI-powered insights to improve your resume.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/analyzer"
              className="inline-flex items-center gap-2 rounded-md bg-blue px-5 py-3 text-sm font-semibold text-white hover:bg-navy transition-colors focus-ring"
            >
              Analyze My Resume <ArrowRight size={16} />
            </Link>
            <Link
              to="/analyzer"
              className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink hover:border-blue hover:text-blue transition-colors focus-ring"
            >
              Try Demo
            </Link>
          </div>
        </div>

        <ScanVisual />
      </div>
    </section>
  );
}

function ScanVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="scan-frame rounded-xl border border-line-strong bg-surface shadow-sm p-6">
        <div className="flex items-center justify-between text-xs font-mono text-ink-soft mb-4">
          <span>resume.pdf</span>
          <span className="text-good">parsing…</span>
        </div>
        <div className="space-y-2.5">
          <div className="h-3 w-2/3 rounded bg-blue-dim" />
          <div className="h-2 w-full rounded bg-line" />
          <div className="h-2 w-11/12 rounded bg-line" />
          <div className="h-2 w-4/5 rounded bg-line" />
          <div className="h-2 w-full rounded bg-line" />
          <div className="mt-4 flex gap-2 flex-wrap">
            {['React', 'JavaScript', 'Git', 'CSS'].map((tag) => (
              <span key={tag} className="rounded-full bg-cyan-dim text-cyan-800 text-[11px] font-mono px-2.5 py-1 text-ink">
                {tag}
              </span>
            ))}
          </div>
          <div className="h-2 w-3/5 rounded bg-line" />
          <div className="h-2 w-full rounded bg-line" />
        </div>
      </div>
      <div className="absolute -bottom-5 -right-5 rounded-lg border border-line-strong bg-navy text-white px-4 py-3 shadow-md">
        <div className="text-[10px] font-mono uppercase tracking-wide text-cyan">Score</div>
        <div className="text-2xl font-display font-semibold leading-none mt-1">86<span className="text-sm text-white/60">/100</span></div>
      </div>
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-line">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-xl">
          <span className="text-xs font-mono uppercase tracking-wide text-blue">the process</span>
          <h2 className="mt-2 text-3xl font-semibold">How It Works</h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-3 gap-8 relative">
          {STEPS.map((step, i) => (
            <div key={step.n} className="relative">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-sm text-cyan">{step.n}</span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-blue-dim text-blue mb-4">
                <step.icon size={20} />
              </div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm text-ink-soft">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="max-w-xl">
          <span className="text-xs font-mono uppercase tracking-wide text-blue">capabilities</span>
          <h2 className="mt-2 text-3xl font-semibold">Everything you need to pass the scan</h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-line bg-surface p-6 hover:border-blue/50 hover:shadow-sm transition-all"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-dim text-cyan mb-4">
                <f.icon size={18} />
              </div>
              <h3 className="font-semibold text-ink">{f.title}</h3>
              <p className="mt-1.5 text-sm text-ink-soft">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
