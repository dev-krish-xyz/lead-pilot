import { ActivityType } from '@prisma/client';
import { prisma } from '../lib/prisma';

export const logActivity = async (
  leadId: string,
  type: ActivityType,
  message: string,
  metadata?: Record<string, unknown>
): Promise<void> => {
  await prisma.activity.create({
    data: {
      leadId,
      type,
      message,
      metadata: metadata ?? null,
    },
  });
};
