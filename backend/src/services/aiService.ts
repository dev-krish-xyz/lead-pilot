import OpenAI from 'openai';
import { CreateLeadDto } from '../types';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// ── Structured Output Schema ───────────────────────────────────────────────────

const QUALIFICATION_SCHEMA = {
  type: 'object',
  properties: {
    leadScore: {
      type: 'integer',
      description: 'Lead quality score 0-100. 80-100=hot, 60-79=warm, 40-59=lukewarm, 0-39=cold',
      minimum: 0,
      maximum: 100,
    },
    industry: {
      type: 'string',
      description: 'Industry sector inferred from company name, website, and message',
    },
    companySize: {
      type: 'string',
      enum: ['Solo', 'Small (2-10)', 'Medium (11-50)', 'Large (51-200)', 'Enterprise (200+)'],
      description: 'Estimated company size based on available context',
    },
    budgetCategory: {
      type: 'string',
      enum: ['Low', 'Medium', 'High', 'Enterprise'],
      description: 'Low=under $5k, Medium=$5k-$25k, High=$25k-$100k, Enterprise=$100k+',
    },
    urgency: {
      type: 'string',
      enum: ['Low', 'Medium', 'High', 'Critical'],
      description: 'Urgency inferred from timeline signals in the message',
    },
    painPoints: {
      type: 'array',
      items: { type: 'string' },
      description: 'Key pain points or challenges identified from the lead message (1-5 items)',
      minItems: 1,
      maxItems: 5,
    },
    recommendedService: {
      type: 'string',
      description: 'Most suitable service to recommend based on the lead\'s needs',
    },
    aiSummary: {
      type: 'string',
      description: '2-3 sentence summary of the lead and why they are or are not a strong fit',
    },
  },
  required: [
    'leadScore',
    'industry',
    'companySize',
    'budgetCategory',
    'urgency',
    'painPoints',
    'recommendedService',
    'aiSummary',
  ],
  additionalProperties: false,
} as const;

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

// ── Lead Qualification ─────────────────────────────────────────────────────────

export const qualifyLead = async (
  lead: CreateLeadDto & { id: string }
): Promise<QualificationResult> => {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content:
          'You are an expert AI sales qualification specialist for a software development and AI automation agency. Analyze inbound leads and provide structured qualification assessments.',
      },
      {
        role: 'user',
        content: `Qualify this inbound lead:

Name: ${lead.name}
Company: ${lead.company}
Website: ${lead.website ?? 'Not provided'}
Country: ${lead.country}
Budget: ${lead.budget}
Service Interest: ${lead.serviceInterest}
Message: ${lead.message}

Evaluate based on: budget alignment, company size signals, urgency/timeline indicators, requirement clarity, and geographic market.`,
      },
    ],
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'lead_qualification',
        strict: true,
        schema: QUALIFICATION_SCHEMA,
      },
    },
    temperature: 0.3,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error('OpenAI returned empty qualification response');

  return JSON.parse(content) as QualificationResult;
};

// ── Email Draft Generation ─────────────────────────────────────────────────────

export const generateEmailDraft = async (
  lead: CreateLeadDto & { id: string },
  qualification: QualificationResult
): Promise<string> => {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content:
          'You are a skilled business development writer. Write personalized, concise follow-up emails (under 180 words) that feel human and reference the prospect\'s specific situation. No generic templates. No subject line — body only.',
      },
      {
        role: 'user',
        content: `Write a follow-up email for:

Prospect: ${lead.name} at ${lead.company} (${lead.country})
Service they want: ${lead.serviceInterest}
Their pain points: ${qualification.painPoints.join(', ')}
Recommended for: ${qualification.recommendedService}
Lead summary: ${qualification.aiSummary}

The email should:
1. Open with a specific reference to their situation (no "I hope this email finds you well")
2. Show we understand their core challenge
3. Briefly explain how we solve it
4. Close with a specific CTA to book a 20-minute discovery call
5. Sound human and confident, not salesy`,
      },
    ],
    temperature: 0.7,
    max_tokens: 450,
  });

  return response.choices[0]?.message?.content ?? '';
};
