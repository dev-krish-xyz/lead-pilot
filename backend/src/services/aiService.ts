import OpenAI from 'openai';
import { CreateLeadDto } from '../types';

// Groq is OpenAI-compatible — just swap baseURL + model.
// Free tier: console.groq.com — 6,000 req/day, no credit card.
const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
});

const MODEL = 'llama-3.3-70b-versatile';

// ── Qualification ─────────────────────────────────────────────────────────────

export interface QualificationResult {
  leadScore: number;
  industry: string;
  companySize: string;
  budgetCategory: string;
  urgency: string;
  painPoints: string[];
  recommendedService: string;
  aiSummary: string;
}

// Groq supports json_object mode (not strict json_schema) — schema goes in the prompt.
const SCHEMA_PROMPT = `
Return ONLY a JSON object with exactly these fields (no markdown, no explanation):
{
  "leadScore": <integer 0-100>,
  "industry": <string>,
  "companySize": <one of: "Solo" | "Small (2-10)" | "Medium (11-50)" | "Large (51-200)" | "Enterprise (200+)">,
  "budgetCategory": <one of: "Low" | "Medium" | "High" | "Enterprise">,
  "urgency": <one of: "Low" | "Medium" | "High" | "Critical">,
  "painPoints": [<string>, ...],
  "recommendedService": <string>,
  "aiSummary": <string, 2-3 sentences>
}

Score guide: 80-100=hot (big budget, urgent, clear needs), 60-79=warm, 40-59=lukewarm, 0-39=cold.
Budget guide: Low=under $5k, Medium=$5k-$25k, High=$25k-$100k, Enterprise=$100k+.
`.trim();

export const qualifyLead = async (
  lead: CreateLeadDto & { id: string }
): Promise<QualificationResult> => {
  const response = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: 'system',
        content:
          'You are an expert AI sales qualification specialist for a software development and AI automation agency. Analyze inbound leads and return structured JSON assessments.',
      },
      {
        role: 'user',
        content: `Qualify this lead:

Name: ${lead.name}
Company: ${lead.company}
Website: ${lead.website ?? 'Not provided'}
Country: ${lead.country}
Budget: ${lead.budget}
Service Interest: ${lead.serviceInterest}
Message: ${lead.message}

${SCHEMA_PROMPT}`,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('Groq returned empty qualification response');

  const parsed = JSON.parse(content) as QualificationResult;

  // Clamp score to valid range in case model drifts
  parsed.leadScore = Math.min(100, Math.max(0, Math.round(parsed.leadScore)));

  return parsed;
};

// ── Email Draft ───────────────────────────────────────────────────────────────

export const generateEmailDraft = async (
  lead: CreateLeadDto & { id: string },
  qualification: QualificationResult
): Promise<string> => {
  const response = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: 'system',
        content:
          "You are a skilled business development writer. Write personalized follow-up emails under 180 words. No subject line — body only. Reference the prospect's specific situation. No generic openers like 'I hope this email finds you well'.",
      },
      {
        role: 'user',
        content: `Write a follow-up email for:

Prospect: ${lead.name} at ${lead.company} (${lead.country})
Service they want: ${lead.serviceInterest}
Pain points: ${qualification.painPoints.join(', ')}
Recommended for: ${qualification.recommendedService}
Context: ${qualification.aiSummary}

Close with a CTA to book a 20-minute discovery call. Sound human and confident, not salesy.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 400,
  });

  return response.choices[0]?.message?.content ?? '';
};
