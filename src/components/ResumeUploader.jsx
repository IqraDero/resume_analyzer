import { useRef, useState } from 'react';
import { UploadCloud, FileCheck2, X, AlertCircle } from 'lucide-react';
import { validateResumeFile, formatFileSize } from '../utils/fileValidation.js';

export default function ResumeUploader({ file, onFileSelected, onFileRemoved, error, disabled }) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  function handleFiles(fileList) {
    const selected = fileList?.[0];
    if (!selected) return;
    const result = validateResumeFile(selected);
    if (!result.valid) {
      onFileSelected(null, result.error);
      return;
    }
    onFileSelected(selected, null);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    if (disabled) return;
    handleFiles(e.dataTransfer.files);
  }

  if (file) {
    return (
      <div className="rounded-xl border border-line bg-surface p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-good-dim text-good shrink-0">
            <FileCheck2 size={20} />
          </span>
          <div className="min-w-0">
            <p className="font-medium text-ink truncate">{file.name}</p>
            <p className="text-sm text-ink-soft">{formatFileSize(file.size)}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onFileRemoved}
          disabled={disabled}
          className="text-sm font-medium text-ink-soft hover:text-bad transition-colors flex items-center gap-1 shrink-0 focus-ring rounded disabled:opacity-50"
        >
          <X size={16} /> Remove
        </button>
      </div>
    );
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload your resume, PDF or DOCX"
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={`focus-ring rounded-xl border-2 border-dashed p-10 text-center cursor-pointer transition-colors
          ${dragActive ? 'border-blue bg-blue-dim' : 'border-line-strong bg-surface hover:border-blue/60'}
          ${disabled ? 'opacity-60 pointer-events-none' : ''}`}
      >
        <div className="mx-auto w-12 h-12 rounded-full bg-blue-dim text-blue flex items-center justify-center mb-4">
          <UploadCloud size={22} />
        </div>
        <h3 className="font-semibold text-ink">Upload Your Resume</h3>
        <p className="text-sm text-ink-soft mt-1">Drag &amp; drop your resume here</p>
        <p className="text-sm text-ink-soft my-2">or</p>
        <span className="inline-flex items-center rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-semibold text-ink hover:border-blue hover:text-blue transition-colors">
          Browse Files
        </span>
        <p className="text-xs text-ink-soft mt-4 font-mono">Supported formats: PDF, DOCX</p>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {error && (
        <div className="mt-3 flex items-start gap-2 text-sm text-bad bg-bad-dim rounded-md px-3 py-2">
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
