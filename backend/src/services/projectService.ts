import { ProjectStatus, ActivityType } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { logActivity } from './activityService';
import { CreateProjectDto, UpdateProjectDto, ProjectQueryParams } from '../types';

const assertCustomerInWorkspace = async (customerId: string, workspaceId: string): Promise<void> => {
  const customer = await prisma.customer.findFirst({ where: { id: customerId, workspaceId } });
  if (!customer) {
    const err = new Error('Customer not found in this workspace.') as Error & { statusCode?: number };
    err.statusCode = 400;
    throw err;
  }
};

// ── Create ─────────────────────────────────────────────────────────────────────

export const createProject = async (data: CreateProjectDto, workspaceId: string) => {
  await assertCustomerInWorkspace(data.customerId, workspaceId);

  const project = await prisma.project.create({
    data: {
      workspaceId,
      customerId: data.customerId,
      name: data.name,
      owner: data.owner,
      status: (data.status as ProjectStatus) ?? ProjectStatus.PLANNING,
      progress: data.progress ?? 0,
      ...(data.due !== undefined && { due: new Date(data.due) }),
    },
  });

  await logActivity(
    workspaceId,
    { projectId: project.id },
    ActivityType.PROJECT_CREATED,
    `Project created: ${project.name}`
  );

  return project;
};

// ── Read (list with filters + pagination) ─────────────────────────────────────

export const getAllProjects = async (query: ProjectQueryParams, workspaceId: string) => {
  const page = Math.max(1, parseInt(query.page ?? '1'));
  const limit = Math.min(100, Math.max(1, parseInt(query.limit ?? '10')));
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = { workspaceId };

  if (query.status) where.status = query.status as ProjectStatus;
  if (query.customerId) where.customerId = query.customerId;
  if (query.search) {
    where.OR = [
      { name: { contains: query.search, mode: 'insensitive' } },
      { owner: { contains: query.search, mode: 'insensitive' } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.project.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { customer: { select: { id: true, company: true } } },
    }),
    prisma.project.count({ where }),
  ]);

  return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};

// ── Read (single) ─────────────────────────────────────────────────────────────

export const getProjectById = async (id: string, workspaceId: string) => {
  return prisma.project.findFirst({
    where: { id, workspaceId },
    include: {
      customer: { select: { id: true, company: true } },
      activities: { orderBy: { createdAt: 'desc' } },
    },
  });
};

// ── Update ─────────────────────────────────────────────────────────────────────

export const updateProject = async (id: string, workspaceId: string, data: UpdateProjectDto) => {
  const existing = await prisma.project.findFirst({ where: { id, workspaceId } });
  if (!existing) return null;

  const statusChanged = data.status !== undefined && data.status !== existing.status;

  const project = await prisma.project.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.owner !== undefined && { owner: data.owner }),
      ...(data.status !== undefined && { status: data.status as ProjectStatus }),
      ...(data.progress !== undefined && { progress: data.progress }),
      ...(data.due !== undefined && { due: new Date(data.due) }),
    },
  });

  if (statusChanged) {
    await logActivity(
      workspaceId,
      { projectId: id },
      ActivityType.STATUS_UPDATED,
      `Status changed from ${existing.status} to ${data.status}`,
      { previousStatus: existing.status, newStatus: data.status }
    );
  } else {
    await logActivity(
      workspaceId,
      { projectId: id },
      ActivityType.PROJECT_UPDATED,
      `Project updated: ${project.name}`
    );
  }

  return project;
};

// ── Delete ────────────────────────────────────────────────────────────────────

export const deleteProject = async (id: string, workspaceId: string): Promise<boolean> => {
  const { count } = await prisma.project.deleteMany({ where: { id, workspaceId } });
  return count > 0;
};
