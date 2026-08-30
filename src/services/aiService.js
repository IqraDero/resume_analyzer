/**
 * AI service
 *
 * API keys are NEVER exposed to the browser.
 * The browser communicates with the Vercel API functions.
 */

function getApiUrl(endpoint) {
  // Always use the same origin as the currently opened website.
  // This prevents requests going to an old/different deployment.
  return `${window.location.origin}/api/${endpoint}`;
}

async function readApiResponse(response) {
  const contentType = response.headers.get("content-type") || "";

  if (!contentType.includes("application/json")) {
    const text = await response.text();
    console.error("Non-JSON API response:", text);

    throw new Error(
      `AI service returned an invalid response (${response.status}).`
    );
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.error ||
        `AI service request failed (${response.status}).`
    );
  }

  return data;
}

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

  const response = await fetch(getApiUrl("analyze"), {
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

  const data = await readApiResponse(response);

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

  const response = await fetch(getApiUrl("chat"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      resumeText,
      parsedResume,
      jobDescription,
      analysis,
      conversationHistory: conversationHistory || [],
      userMessage,
    }),
  });

  const data = await readApiResponse(response);

  if (!data?.message) {
    throw new Error("AI returned an empty response.");
  }

  return data.message;
}

