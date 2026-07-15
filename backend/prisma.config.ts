// Prisma 7 configuration — used by CLI commands (prisma db push, migrate, studio)
import type { PrismaConfig } from 'prisma';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

// dotenv is loaded automatically by Prisma CLI from .env
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);

export default {
  schema: {
    kind: 'single',
    filePath: './prisma/schema.prisma',
  },
  migrate: {
    adapter,
  },
} satisfies PrismaConfig;
