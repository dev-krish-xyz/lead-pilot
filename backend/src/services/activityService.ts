import { ActivityType, Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';

// Exactly one of these keys should be set — mirrors Activity's nullable-FK-per-type
// columns (Prisma has no native polymorphic relation).
export type ActivityEntity = { leadId: string } | { customerId: string } | { projectId: string };

export const logActivity = async (
  workspaceId: string,
  entity: ActivityEntity,
  type: ActivityType,
  message: string,
  metadata?: Record<string, unknown>
): Promise<void> => {
  await prisma.activity.create({
    data: {
      workspaceId,
      ...entity,
      type,
      message,
      metadata: metadata === undefined ? Prisma.JsonNull : (metadata as Prisma.InputJsonValue),
    },
  });
};
