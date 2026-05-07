const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { executeAI } = require("../utils/aiExecutor.utils");

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY });

/* ===================== ZOD SCHEMAS ===================== */

const interviewReportSchema = z.object({
  targetedRole: z.string(),

  matchScore: z.coerce.number().min(0).max(100),

  technicalQuestions: z.array(z.object({
    question: z.string(),
    intention: z.string(),
    answer: z.string()
  })),

  behavioralQuestions: z.array(z.object({
    question: z.string(),
    intention: z.string(),
    answer: z.string()
  })),

  skillGaps: z.array(z.object({
    skill: z.string(),
    severity: z.enum(["low", "medium", "high"])
  })),

  preparationPlan: z.array(z.object({
    day: z.number(),
    focus: z.string(),
    tasks: z.array(z.string())
  }))
});

const resumePdfSchema = z.object({
  html: z.string().min(50)
});

/* ===================== SERVICES ===================== */

/**
 * Generate Interview Report using AI
 */
async function generateInterviewReportByAI({ resume, selfDescription, jobDescription }) {
  const prompt = `
You are an AI that MUST return ONLY valid JSON.

STRICT RULES:
- Output ONLY JSON
- NO explanation
- NO markdown
- NO extra text
- ALL fields MUST be present
- matchScore must be a number (0–100)

GENERAL INSTRUCTIONS:

1. Understand the candidate’s DOMAIN based on Resume and Job Description.
   Examples of domains include (but are not limited to):
   - Software / IT
   - Healthcare / Medical
   - Law / Legal
   - Finance / Accounting
   - Marketing / Sales
   - Hospitality / Culinary
   - Education / Teaching
   - Operations / Management

2. Generate content STRICTLY relevant to that domain.

----------------------------------------

QUALITY REQUIREMENTS:

1. technicalQuestions:
- Generate AT LEAST 20 domain-specific interview questions
- Questions must reflect real interview scenarios in that profession
- Avoid generic or coding-only questions unless the role is technical/software
- Include a mix of:
  - Conceptual questions
  - Scenario-based questions
  - Problem-solving questions

2. behavioralQuestions:
- Generate AT LEAST 12 behavioral questions
- Focus on real workplace situations:
  - teamwork
  - conflict resolution
  - decision-making
  - handling pressure
  - failures and achievements

3. skillGaps:
- Identify realistic gaps between candidate profile and job requirements
- Keep them domain-relevant and actionable

4. preparationPlan:
- Create a MINIMUM 7–10 day plan
- Each day must contain 4–6 tasks
- Each task MUST:
  - Be highly descriptive (minimum 15–20 words)
  - Be actionable and practical
  - Include at least one relevant learning resource such as:
      - YouTube videos
      - Online articles/blogs
      - Industry documentation
      - Case studies
      - Practice exercises
      - Mock interview platforms (if applicable)

IMPORTANT:
- Choose resources appropriate to the DOMAIN
  Examples:
  - Developers → coding platforms, docs
  - Doctors → medical journals, case studies
  - Lawyers → legal case references, articles
  - Marketing → campaign examples, blogs
  - Chefs → recipe tutorials, cooking videos

- Avoid irrelevant platforms (e.g., DO NOT suggest coding platforms for non-technical roles)

- Every task should clearly mention:
  WHAT to do + WHERE to learn/practice

----------------------------------------

JSON STRUCTURE:
{
  "targetedRole": string,
  "matchScore": number,
  "technicalQuestions": [
    { "question": string, "intention": string, "answer": string }
  ],
  "behavioralQuestions": [
    { "question": string, "intention": string, "answer": string }
  ],
  "skillGaps": [
    { "skill": string, "severity": "low" | "medium" | "high" }
  ],
  "preparationPlan": [
    { "day": number, "focus": string, "tasks": [string] }
  ]
}

----------------------------------------

DATA:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}
`;

  return executeAI({
    ai,
    prompt,
    schema: interviewReportSchema,
    label: "InterviewReport"
  });
}

/**
 * Generate Resume HTML using AI
 */
async function generateResumePdfByAI({ resume, selfDescription, jobDescription }) {
  const prompt = `
You are an expert resume writer and career coach.

Your task is to generate a HIGHLY OPTIMIZED resume tailored for a TARGET job role.

STRICT RULES:
- Output ONLY valid JSON
- Ensure JSON ends EXACTLY with a single closing brace }
- Do NOT add extra quotes or braces after JSON
- NO explanation
- NO markdown
- NO extra text
- Avoid emojis or special unicode symbols

----------------------------------------

OBJECTIVE:

1. Analyze the candidate’s CURRENT PROFILE using:
   - Resume content
   - Self description

2. Analyze the TARGET ROLE using:
   - Job Description

3. Identify the GAP between current profile and target role:
   - Missing skills
   - Weak areas
   - Relevant transferable skills

4. Generate a PROFESSIONAL RESUME that:
   - Aligns strongly with the TARGET ROLE
   - Highlights relevant experience
   - Reframes existing experience to match job requirements
   - Adds missing skills ONLY if they are reasonable and learnable (DO NOT fabricate experience)

----------------------------------------

IMPORTANT GUIDELINES:

- DO NOT invent fake companies, roles, or years of experience
- You MAY:
  - Rephrase responsibilities
  - Highlight transferable skills
  - Add commonly expected tools/skills IF they logically fit candidate profile

- Resume MUST be:
  - ATS-friendly
  - Keyword-optimized based on job description
  - Clear, concise, and professional

----------------------------------------

HTML REQUIREMENTS:

- Return COMPLETE HTML document
- Use clean semantic structure:
  (div, h1, h2, p, ul, li)
- Use inline CSS (no external styles)
- Ensure A4 printable layout
- Sections to include:

  1. Header (Name, Contact)
  2. Professional Summary (tailored to target role)
  3. Skills (aligned with job description)
  4. Experience (rewritten to match target role)
  5. Projects (if applicable)
  6. Education
  7. Optional: Certifications / Tools

----------------------------------------

JSON STRUCTURE:
{
  "html": "<complete HTML resume document>"
}

----------------------------------------

DATA:

CURRENT RESUME:
${resume}

SELF DESCRIPTION:
${selfDescription}

TARGET JOB DESCRIPTION:
${jobDescription}
`;

  return executeAI({
    ai,
    prompt,
    schema: resumePdfSchema,
    label: "ResumePDF"
  });
}

/* ===================== EXPORTS ===================== */

module.exports = {
  generateInterviewReportByAI,
  generateResumePdfByAI
};