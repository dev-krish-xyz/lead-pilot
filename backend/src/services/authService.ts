import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { MembershipRole } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../middleware/errorHandler';

const ACCESS_TOKEN_TTL = '15m';
const REFRESH_TOKEN_TTL = '7d';
export const REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export interface TokenPayload {
  sub: string; // userId
  workspaceId: string;
  role: MembershipRole;
}

function fail(message: string, statusCode: number): AppError {
  const err = new Error(message) as AppError;
  err.statusCode = statusCode;
  return err;
}

function getAccessSecret(): string {
  const secret = process.env.JWT_ACCESS_SECRET;
  if (!secret) throw new Error('JWT_ACCESS_SECRET is not set.');
  return secret;
}

function getRefreshSecret(): string {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) throw new Error('JWT_REFRESH_SECRET is not set.');
  return secret;
}

function signAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, getAccessSecret(), { expiresIn: ACCESS_TOKEN_TTL });
}

function signRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, getRefreshSecret(), { expiresIn: REFRESH_TOKEN_TTL });
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'workspace';
}

async function uniqueWorkspaceSlug(base: string): Promise<string> {
  let slug = base;
  let suffix = 0;
  while (await prisma.workspace.findUnique({ where: { slug } })) {
    suffix += 1;
    slug = `${base}-${suffix}`;
  }
  return slug;
}

// ── Register ───────────────────────────────────────────────────────────────────
// Creates the User + a brand-new Workspace + an OWNER Membership in one transaction.

export const register = async (data: { email: string; password: string; name: string; workspaceName?: string }) => {
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) throw fail('An account with this email already exists.', 409);

  const passwordHash = await bcrypt.hash(data.password, 12);
  const workspaceName = data.workspaceName?.trim() || `${data.name}'s Workspace`;
  const slug = await uniqueWorkspaceSlug(slugify(workspaceName));

  const user = await prisma.user.create({
    data: {
      email: data.email,
      passwordHash,
      name: data.name,
      memberships: {
        create: {
          role: MembershipRole.OWNER,
          workspace: { create: { name: workspaceName, slug } },
        },
      },
    },
    include: { memberships: { include: { workspace: true } } },
  });

  const membership = user.memberships[0];
  return issueSession(user, membership);
};

// ── Login ──────────────────────────────────────────────────────────────────────
// Users can belong to multiple workspaces later; for now we sign into the
// earliest membership (their original workspace) until workspace-switching exists.

export const login = async (data: { email: string; password: string }) => {
  const user = await prisma.user.findUnique({
    where: { email: data.email },
    include: { memberships: { include: { workspace: true }, orderBy: { createdAt: 'asc' } } },
  });

  if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
    throw fail('Invalid email or password.', 401);
  }

  const membership = user.memberships[0];
  if (!membership) throw fail('No workspace membership found for this account.', 403);

  return issueSession(user, membership);
};

// ── Refresh ────────────────────────────────────────────────────────────────────

export const refresh = async (token: string) => {
  let decoded: TokenPayload;
  try {
    decoded = jwt.verify(token, getRefreshSecret()) as TokenPayload;
  } catch {
    throw fail('Invalid or expired refresh token.', 401);
  }

  // Re-check membership still exists (and pick up any role change) before reissuing.
  const membership = await prisma.membership.findFirst({
    where: { userId: decoded.sub, workspaceId: decoded.workspaceId },
  });
  if (!membership) throw fail('Membership no longer exists.', 401);

  const payload: TokenPayload = { sub: decoded.sub, workspaceId: membership.workspaceId, role: membership.role };
  return { accessToken: signAccessToken(payload), refreshToken: signRefreshToken(payload) };
};

// ── Me ─────────────────────────────────────────────────────────────────────────

export const getMe = async (userId: string, workspaceId: string) => {
  const [user, membership] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId } }),
    prisma.membership.findFirst({ where: { userId, workspaceId }, include: { workspace: true } }),
  ]);

  if (!user || !membership) return null;

  return {
    user: { id: user.id, email: user.email, name: user.name },
    workspace: { id: membership.workspace.id, name: membership.workspace.name, slug: membership.workspace.slug },
    role: membership.role,
  };
};

// ── Shared session issuing ────────────────────────────────────────────────────

function issueSession(
  user: { id: string; email: string; name: string },
  membership: { workspaceId: string; role: MembershipRole; workspace: { id: string; name: string; slug: string } }
) {
  const payload: TokenPayload = { sub: user.id, workspaceId: membership.workspaceId, role: membership.role };

  return {
    user: { id: user.id, email: user.email, name: user.name },
    workspace: membership.workspace,
    role: membership.role,
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}
