const ALLOWED_EXTENSIONS = ['pdf', 'docx'];
const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

/**
 * Validates an uploaded resume file.
 * Returns { valid: boolean, error?: string }
 */
export function validateResumeFile(file) {
  if (!file) {
    return { valid: false, error: 'No file was selected.' };
  }

  const extension = file.name.split('.').pop()?.toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return { valid: false, error: 'Please upload a PDF or DOCX file.' };
  }

  // Some browsers/OSes don't reliably set MIME type; only reject when it's
  // present and clearly wrong, rather than treating a blank type as invalid.
  if (file.type && !ALLOWED_MIME_TYPES.includes(file.type)) {
    return { valid: false, error: 'Please upload a PDF or DOCX file.' };
  }

  if (file.size === 0) {
    return { valid: false, error: 'This file appears to be empty. Please try another file.' };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return { valid: false, error: 'This file is too large. Please upload a file under 10 MB.' };
  }

  return { valid: true };
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
