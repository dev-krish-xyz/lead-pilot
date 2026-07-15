import { LeadStatus, ActivityType } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { logActivity } from './activityService';
import { CreateLeadDto, LeadQueryParams, DashboardStats } from '../types';

// ── Create ────────────────────────────────────────────────────────────────────

export const createLead = async (data: CreateLeadDto) => {
  const lead = await prisma.lead.create({ data });

  await logActivity(
    lead.id,
    ActivityType.LEAD_CREATED,
    `Lead created for ${lead.name} from ${lead.company}`
  );

  return lead;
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
