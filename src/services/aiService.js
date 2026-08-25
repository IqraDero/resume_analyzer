/**

 * The OpenAI API key is NOT used here.
 * The browser calls our secure /api/analyze endpoint instead.
 */

export async function analyzeResume(
  resumeText,
  parsedResume,
  jobDescription
) {
  if (!resumeText?.trim()) {
    throw new Error("Resume text is missing.");
  }

  if (!jobDescription?.trim()) {
    throw new Error("Please enter a job description.");
  }

  const response = await fetch("/api/analyze", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      resumeText,
      parsedResume,
      jobDescription,
    }),
  });

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid response from AI service.");
  }

  if (!response.ok) {
    throw new Error(
      data?.error || "Unable to analyze the resume."
    );
  }

  if (!data?.analysis) {
    throw new Error("AI returned an invalid analysis.");
  }

  return data.analysis;
}

/**
 * Phase 4 placeholder.
 *
 * Do not implement chatbot yet.
 */
export async function generateChatResponse(
  resumeText,
  parsedResume,
  jobDescription,
  analysis,
  conversationHistory,
  userMessage
) {
  throw new Error(
    "generateChatResponse() will be implemented in Phase 4."
  );
}