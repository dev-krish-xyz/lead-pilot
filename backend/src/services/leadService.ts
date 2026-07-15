import { LeadStatus, ActivityType } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { logActivity } from './activityService';
import { qualifyLead, generateEmailDraft } from './aiService';
import { triggerN8nWebhook } from './n8nService';
import { sendSlackAlert } from './slackService';
import { CreateLeadDto, LeadQueryParams, DashboardStats } from '../types';

// ── Create + AI Qualification Workflow ────────────────────────────────────────
//
// Flow:  save raw lead
//        → trigger n8n webhook (async, fire-and-forget)
//        → OpenAI qualification (structured output)
//        → generate email draft
//        → update lead with AI results
//        → if score >= 80: Slack alert
//        → log all activities

export const createLead = async (data: CreateLeadDto) => {
  // 1. Persist the raw lead immediately
  const lead = await prisma.lead.create({ data });

  await logActivity(
    lead.id,
    ActivityType.LEAD_CREATED,
    `Lead created for ${lead.name} from ${lead.company}`
  );

  // 2. Trigger n8n webhook — non-blocking, never fails the request
  triggerN8nWebhook(lead).catch(console.error);

  // 3. Run AI qualification (skipped if OPENAI_API_KEY not set)
  if (!process.env.OPENAI_API_KEY) {
    console.warn('[AI] OPENAI_API_KEY not set — skipping qualification');
    return lead;
  }

  try {
    // 3a. Qualify lead with structured OpenAI output
    const qualification = await qualifyLead({ ...data, id: lead.id });

    // 3b. Generate personalized follow-up email draft
    const emailDraft = await generateEmailDraft({ ...data, id: lead.id }, qualification);

    // 3c. Persist AI results and advance status to QUALIFIED
    const qualifiedLead = await prisma.lead.update({
      where: { id: lead.id },
      data: {
        status: LeadStatus.QUALIFIED,
        leadScore: qualification.leadScore,
        industry: qualification.industry,
        companySize: qualification.companySize,
        budgetCategory: qualification.budgetCategory,
        urgency: qualification.urgency,
        painPoints: qualification.painPoints,
        recommendedService: qualification.recommendedService,
        aiSummary: qualification.aiSummary,
        emailDraft,
      },
      include: { activities: { orderBy: { createdAt: 'desc' } } },
    });

    await logActivity(
      lead.id,
      ActivityType.AI_QUALIFIED,
      `AI Score: ${qualification.leadScore}/100 — ${qualification.urgency} urgency, ${qualification.budgetCategory} budget`,
      { score: qualification.leadScore, industry: qualification.industry }
    );

    await logActivity(
      lead.id,
      ActivityType.EMAIL_DRAFTED,
      'Personalized follow-up email draft generated'
    );

    // 3d. Slack alert for hot leads (score >= 80)
    if (qualification.leadScore >= 80) {
      await sendSlackAlert(data, qualification.leadScore, qualification.aiSummary, qualification.recommendedService);
      await logActivity(
        lead.id,
        ActivityType.SLACK_NOTIFIED,
        `Slack hot-lead alert sent (score: ${qualification.leadScore})`
      );
    }

    return qualifiedLead;
  } catch (err) {
    // AI failure is non-fatal — return the raw lead so the user isn't blocked
    console.error('[AI] Qualification pipeline failed:', (err as Error).message);
    return lead;
  }
};

// ── Read (list with filters + pagination) ─────────────────────────────────────

export const getAllLeads = async (query: LeadQueryParams) => {
  const page = Math.max(1, parseInt(query.page ?? '1'));
  const limit = Math.min(100, Math.max(1, parseInt(query.limit ?? '10')));
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {};

  if (query.status) {
    where.status = query.status as LeadStatus;
  }

  if (query.search) {
    where.OR = [
      { name: { contains: query.search, mode: 'insensitive' } },
      { email: { contains: query.search, mode: 'insensitive' } },
      { company: { contains: query.search, mode: 'insensitive' } },
    ];
  }

  if (query.minScore || query.maxScore) {
    const scoreFilter: Record<string, number> = {};
    if (query.minScore) scoreFilter.gte = parseInt(query.minScore);
    if (query.maxScore) scoreFilter.lte = parseInt(query.maxScore);
    where.leadScore = scoreFilter;
  }

  const [data, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        activities: {
          orderBy: { createdAt: 'desc' },
          take: 3,
        },
      },
    }),
    prisma.lead.count({ where }),
  ]);

  return {
    data,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
};

// ── Read (single) ─────────────────────────────────────────────────────────────

export const getLeadById = async (id: string) => {
  return prisma.lead.findUnique({
    where: { id },
    include: {
      activities: { orderBy: { createdAt: 'desc' } },
    },
  });
};

// ── Update Status ─────────────────────────────────────────────────────────────

export const updateLeadStatus = async (id: string, status: LeadStatus) => {
  // Fetch previous status before updating for the activity log
  const existing = await prisma.lead.findUnique({
    where: { id },
    select: { status: true },
  });

  const lead = await prisma.lead.update({
    where: { id },
    data: { status },
    include: {
      activities: { orderBy: { createdAt: 'desc' } },
    },
  });

  await logActivity(
    id,
    ActivityType.STATUS_UPDATED,
    `Status changed from ${existing?.status ?? 'unknown'} to ${status}`,
    { previousStatus: existing?.status, newStatus: status }
  );

  return lead;
};

// ── Delete ────────────────────────────────────────────────────────────────────

export const deleteLead = async (id: string) => {
  return prisma.lead.delete({ where: { id } });
};

// ── Dashboard Stats ───────────────────────────────────────────────────────────

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const [total, hot, qualified, avgResult, byStatus] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { leadScore: { gte: 80 } } }),
    prisma.lead.count({ where: { status: { not: LeadStatus.NEW } } }),
    prisma.lead.aggregate({
      _avg: { leadScore: true },
      where: { leadScore: { not: null } },
    }),
    prisma.lead.groupBy({
      by: ['status'],
      _count: { status: true },
    }),
  ]);

  return {
    total,
    hot,
    qualified,
    averageScore: Math.round(avgResult._avg.leadScore ?? 0),
    byStatus: byStatus.reduce<Record<string, number>>((acc, row) => {
      acc[row.status] = row._count.status;
      return acc;
    }, {}),
  };
};
