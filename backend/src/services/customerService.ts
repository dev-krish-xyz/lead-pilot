import { CustomerHealth, ActivityType } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { logActivity } from './activityService';
import { CreateCustomerDto, UpdateCustomerDto, CustomerQueryParams } from '../types';

// ── Create ─────────────────────────────────────────────────────────────────────

export const createCustomer = async (data: CreateCustomerDto, workspaceId: string) => {
  const customer = await prisma.customer.create({
    data: {
      workspaceId,
      company: data.company,
      contact: data.contact,
      email: data.email,
      plan: data.plan,
      mrr: data.mrr,
      health: (data.health as CustomerHealth) ?? CustomerHealth.HEALTHY,
      ...(data.since !== undefined && { since: new Date(data.since) }),
    },
  });

  await logActivity(
    workspaceId,
    { customerId: customer.id },
    ActivityType.CUSTOMER_CREATED,
    `Customer created: ${customer.company}`
  );

  return customer;
};

// ── Read (list with filters + pagination) ─────────────────────────────────────

export const getAllCustomers = async (query: CustomerQueryParams, workspaceId: string) => {
  const page = Math.max(1, parseInt(query.page ?? '1'));
  const limit = Math.min(100, Math.max(1, parseInt(query.limit ?? '10')));
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = { workspaceId };

  if (query.health) {
    where.health = query.health as CustomerHealth;
  }

  if (query.search) {
    where.OR = [
      { company: { contains: query.search, mode: 'insensitive' } },
      { contact: { contains: query.search, mode: 'insensitive' } },
      { email: { contains: query.search, mode: 'insensitive' } },
    ];
  }

  const [data, total] = await Promise.all([
    prisma.customer.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { projects: true } } },
    }),
    prisma.customer.count({ where }),
  ]);

  return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
};

// ── Read (single) ─────────────────────────────────────────────────────────────

export const getCustomerById = async (id: string, workspaceId: string) => {
  return prisma.customer.findFirst({
    where: { id, workspaceId },
    include: {
      projects: { orderBy: { createdAt: 'desc' } },
      activities: { orderBy: { createdAt: 'desc' } },
    },
  });
};

// ── Update ─────────────────────────────────────────────────────────────────────

export const updateCustomer = async (id: string, workspaceId: string, data: UpdateCustomerDto) => {
  const existing = await prisma.customer.findFirst({ where: { id, workspaceId } });
  if (!existing) return null;

  const customer = await prisma.customer.update({
    where: { id },
    data: {
      ...(data.company !== undefined && { company: data.company }),
      ...(data.contact !== undefined && { contact: data.contact }),
      ...(data.email !== undefined && { email: data.email }),
      ...(data.plan !== undefined && { plan: data.plan }),
      ...(data.mrr !== undefined && { mrr: data.mrr }),
      ...(data.health !== undefined && { health: data.health as CustomerHealth }),
      ...(data.since !== undefined && { since: new Date(data.since) }),
    },
  });

  await logActivity(
    workspaceId,
    { customerId: id },
    ActivityType.CUSTOMER_UPDATED,
    `Customer updated: ${customer.company}`
  );

  return customer;
};

// ── Delete ────────────────────────────────────────────────────────────────────
// Blocked (409) if the customer still has projects — deleting a customer should
// never silently wipe project history. The Project.customer FK is onDelete:
// Restrict as a DB-level backstop; this check exists purely for a clear message.

export const deleteCustomer = async (id: string, workspaceId: string): Promise<boolean> => {
  const existing = await prisma.customer.findFirst({
    where: { id, workspaceId },
    include: { _count: { select: { projects: true } } },
  });
  if (!existing) return false;

  if (existing._count.projects > 0) {
    const err = new Error(
      `Cannot delete customer with ${existing._count.projects} active project(s). Reassign or delete them first.`
    ) as Error & { statusCode?: number };
    err.statusCode = 409;
    throw err;
  }

  await prisma.customer.delete({ where: { id } });
  return true;
};
