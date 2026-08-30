import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const resumeAnalysisSchema = {
  type: "object",
  properties: {
    score: {
      type: "number",
      description: "Overall resume score from 0 to 100.",
    },

    sectionScores: {
      type: "object",
      properties: {
        summary: { type: "number" },
        skills: { type: "number" },
        experience: { type: "number" },
        education: { type: "number" },
        projects: { type: "number" },
        certifications: { type: "number" },
      },
      required: [
        "summary",
        "skills",
        "experience",
        "education",
        "projects",
        "certifications",
      ],
    },

    strengths: {
      type: "array",
      items: { type: "string" },
    },

    weaknesses: {
      type: "array",
      items: { type: "string" },
    },

    suggestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          category: { type: "string" },
          issue: { type: "string" },
          suggestion: { type: "string" },
          priority: {
            type: "string",
            enum: ["High", "Medium", "Low"],
          },
        },
        required: [
          "category",
          "issue",
          "suggestion",
          "priority",
        ],
      },
    },

    keywordAnalysis: {
      type: "object",
      properties: {
        matched: {
          type: "array",
          items: { type: "string" },
        },

        missing: {
          type: "array",
          items: { type: "string" },
        },

        matchPercentage: {
          type: "number",
        },
      },
      required: [
        "matched",
        "missing",
        "matchPercentage",
      ],
    },
  },

  required: [
    "score",
    "sectionScores",
    "strengths",
    "weaknesses",
    "suggestions",
    "keywordAnalysis",
  ],
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const {
      resumeText,
      parsedResume,
      jobDescription,
    } = req.body || {};

    if (!resumeText?.trim()) {
      return res.status(400).json({
        error: "Resume text is required.",
      });
    }

    if (!jobDescription?.trim()) {
      return res.status(400).json({
        error: "Job description is required.",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      console.error("GEMINI_API_KEY is not configured.");

      return res.status(500).json({
        error: "Gemini API is not configured.",
      });
    }

    const prompt = `
You are an expert professional resume reviewer,
ATS specialist, and career coach.

Analyze the candidate's resume against the provided job description.

IMPORTANT RULES:

1. Use ONLY information actually present in the resume.
2. Never invent work experience.
3. Never invent education.
4. Never invent skills.
5. Never invent certifications.
6. Never invent achievements.
7. Never invent job titles.
8. Give evidence-based feedback.
9. Identify important keywords from the job description.
10. Compare those keywords against the actual resume.
11. Missing keywords must genuinely be missing or insufficiently represented.
12. Generate a score from 0 to 100.
13. If a resume section does not exist, do not invent content.
14. Keep all feedback specific and actionable.
15. Do not rewrite the candidate's resume unless necessary.
16. Base keyword matching on the actual resume text.

========================
COMPLETE RESUME TEXT
========================

${resumeText}

========================
STRUCTURED RESUME DATA
========================

${JSON.stringify(parsedResume, null, 2)}

========================
JOB DESCRIPTION
========================

${jobDescription}

========================
ANALYSIS REQUIRED
========================

Evaluate:

- Overall resume quality
- Professional summary
- Skills
- Work experience
- Education
- Projects
- Certifications
- Job relevance
- ATS relevance
- Keyword matching
- Clarity
- Specificity
- Actionable improvements

Return ONLY valid JSON matching the provided schema.
`;

    const response = await ai.models.generateContent({
  model: "gemini-3.6-flash",
      contents: prompt,

      config: {
        responseMimeType: "application/json",
        responseSchema: resumeAnalysisSchema,
        temperature: 0.2,
      },
    });

    const outputText = response.text;

    if (!outputText) {
      throw new Error("Gemini returned an empty response.");
    }

    let analysis;

    try {
      analysis = JSON.parse(outputText);
    } catch (parseError) {
      console.error("Gemini JSON parse error:", parseError);
      console.error("Gemini response:", outputText);

      throw new Error("Gemini returned invalid JSON.");
    }

    return res.status(200).json({
      success: true,
      analysis,
    });

  } catch (error) {
    console.error("Gemini resume analysis error:", error);

    return res.status(500).json({
      error:
        error?.message ||
        "Unable to analyze the resume right now.",
    });
  }
}