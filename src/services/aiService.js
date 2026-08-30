/**
 * AI service
 
 * The Gemini API key is never exposed to the browser.
 * The browser communicates with our secure Vercel API endpoints.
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


export async function generateChatResponse(
  resumeText,
  parsedResume,
  jobDescription,
  analysis,
  conversationHistory,
  userMessage
) {
  if (!resumeText?.trim()) {
    throw new Error("Resume text is missing.");
  }

  if (!userMessage?.trim()) {
    throw new Error("Please enter a message.");
  }

  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      resumeText,
      parsedResume,
      jobDescription,
      analysis,
      conversationHistory,
      userMessage,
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
      data?.error || "Unable to generate AI response."
    );
  }

  if (!data?.message) {
    throw new Error("AI returned an empty response.");
  }

  return data.message;
}