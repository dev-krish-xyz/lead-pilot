-- CreateEnum
CREATE TYPE "MembershipRole" AS ENUM ('OWNER', 'ADMIN', 'MEMBER', 'VIEWER');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "workspaces" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "workspaces_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "memberships" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "workspaceId" TEXT NOT NULL,
    "role" "MembershipRole" NOT NULL DEFAULT 'MEMBER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "memberships_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "workspaces_slug_key" ON "workspaces"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "memberships_userId_workspaceId_key" ON "memberships"("userId", "workspaceId");

-- AddForeignKey
ALTER TABLE "memberships" ADD CONSTRAINT "memberships_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "memberships" ADD CONSTRAINT "memberships_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspaces"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Seed one default workspace to own every pre-existing lead/activity row
-- (predates multi-tenancy — the public capture form has no auth context to
-- pick a workspace from, see leadService.getDefaultWorkspaceId).
INSERT INTO "workspaces" ("id", "name", "slug", "createdAt", "updatedAt")
VALUES ('default-workspace', 'Default Workspace', 'default', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- AlterTable: add workspaceId nullable first so existing rows can be backfilled
ALTER TABLE "leads" ADD COLUMN "workspaceId" TEXT;
ALTER TABLE "activities" ADD COLUMN "workspaceId" TEXT;

-- Backfill existing rows into the default workspace
UPDATE "leads" SET "workspaceId" = 'default-workspace' WHERE "workspaceId" IS NULL;
UPDATE "activities" a SET "workspaceId" = l."workspaceId"
  FROM "leads" l WHERE a."leadId" = l."id" AND a."workspaceId" IS NULL;

-- Now that every row has a value, enforce NOT NULL
ALTER TABLE "leads" ALTER COLUMN "workspaceId" SET NOT NULL;
ALTER TABLE "activities" ALTER COLUMN "workspaceId" SET NOT NULL;

-- Replace the old globally-unique email index with a per-workspace one
DROP INDEX "leads_email_key";
CREATE UNIQUE INDEX "leads_workspaceId_email_key" ON "leads"("workspaceId", "email");

-- AddForeignKey
ALTER TABLE "leads" ADD CONSTRAINT "leads_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspaces"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activities" ADD CONSTRAINT "activities_workspaceId_fkey" FOREIGN KEY ("workspaceId") REFERENCES "workspaces"("id") ON DELETE CASCADE ON UPDATE CASCADE;
