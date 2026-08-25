import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const resumeAnalysisSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    score: {
      type: "number",
      description: "Overall resume score from 0 to 100.",
    },

    sectionScores: {
      type: "object",
      additionalProperties: false,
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
      items: {
        type: "string",
      },
    },

    weaknesses: {
      type: "array",
      items: {
        type: "string",
      },
    },

    suggestions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          category: { type: "string" },
          issue: { type: "string" },
          suggestion: { type: "string" },
          priority: {
            type: "string",
            enum: ["High", "Medium", "Low"],
          },
        },
        required: ["category", "issue", "suggestion", "priority"],
      },
    },

    keywordAnalysis: {
      type: "object",
      additionalProperties: false,
      properties: {
        matched: {
          type: "array",
          items: {
            type: "string",
          },
        },

        missing: {
          type: "array",
          items: {
            type: "string",
          },
        },

        matchPercentage: {
          type: "number",
        },
      },
      required: ["matched", "missing", "matchPercentage"],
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
    const { resumeText, parsedResume, jobDescription } = req.body || {};

    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({
        error: "Resume text is required.",
      });
    }

    if (!jobDescription || !jobDescription.trim()) {
      return res.status(400).json({
        error: "Job description is required.",
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not configured.");

      return res.status(500).json({
        error: "AI service is not configured.",
      });
    }

    const prompt = `
You are an expert professional resume reviewer, ATS specialist,
and career coach.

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
12. Generate a score from 0 to 100 based on resume quality and relevance.
13. If a resume section does not exist, do not invent content for it.

====================
COMPLETE RESUME TEXT
====================

${resumeText}

====================
STRUCTURED RESUME DATA
====================

${JSON.stringify(parsedResume, null, 2)}

====================
JOB DESCRIPTION
====================

${jobDescription}

====================
ANALYSIS REQUIRED
====================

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

Return ONLY the requested structured result.
`;

    const response = await openai.responses.create({
      model: "gpt-5.6",
      input: prompt,

      text: {
        format: {
          type: "json_schema",
          name: "resume_analysis",
          strict: true,
          schema: resumeAnalysisSchema,
        },
      },
    });

    if (!response.output_text) {
      throw new Error("Empty AI response.");
    }

    const analysis = JSON.parse(response.output_text);

    return res.status(200).json({
      success: true,
      analysis,
    });
 } catch (error) {
  console.error("Resume analysis error:", error);

  const status = error?.status || 500;

  if (status === 429) {
    return res.status(429).json({
      error:
        "AI service quota is unavailable. Please check the OpenAI API billing or usage limit.",
    });
  }

  return res.status(500).json({
    error:
      error?.message || "Unable to analyze the resume right now.",
  });
}
}
