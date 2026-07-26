import { describe, it, expect, afterAll } from 'vitest';
import request from 'supertest';

// Force the AI qualification pipeline to no-op — tests should never depend on
// a live Groq call. leadService.createLead already treats a missing key as
// "skip qualification, return the raw lead" so this is a real supported path.
process.env.GROQ_API_KEY = '';

import app from '../app';
import { prisma } from '../lib/prisma';

const TEST_EMAIL = `phase1-test-${Date.now()}@example.com`;
const TEST_PASSWORD = 'correct-horse-battery-staple';
const TEST_LEAD_EMAIL = `phase1-lead-${Date.now()}@example.com`;

let accessToken: string;

// File-level, not per-describe: both describe blocks below create rows tied
// to these constants, and a per-describe afterAll would fire before the
// later block's tests even run.
afterAll(async () => {
  await prisma.lead.deleteMany({ where: { email: TEST_LEAD_EMAIL } });
  const user = await prisma.user.findUnique({
    where: { email: TEST_EMAIL },
    include: { memberships: true },
  });
  if (user) {
    const workspaceIds = user.memberships.map((m) => m.workspaceId);
    await prisma.membership.deleteMany({ where: { userId: user.id } });
    await prisma.user.delete({ where: { id: user.id } });
    await prisma.workspace.deleteMany({ where: { id: { in: workspaceIds } } });
  }
  await prisma.$disconnect();
});

describe('Auth (Phase 1)', () => {
  it('registers a new user + workspace', async () => {
    const res = await request(app).post('/api/auth/register').send({
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
      name: 'Test User',
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeTypeOf('string');
    expect(res.body.data.user.email).toBe(TEST_EMAIL);
    expect(res.body.data.role).toBe('OWNER');
    expect(res.headers['set-cookie']?.[0]).toMatch(/refreshToken=/);

    accessToken = res.body.data.accessToken;
  });

  it('rejects duplicate registration', async () => {
    const res = await request(app).post('/api/auth/register').send({
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
      name: 'Test User',
    });
    expect(res.status).toBe(409);
  });

  it('rejects login with the wrong password', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: TEST_EMAIL,
      password: 'wrong-password',
    });
    expect(res.status).toBe(401);
  });

  it('logs in with correct credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: TEST_EMAIL,
      password: TEST_PASSWORD,
    });
    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toBeTypeOf('string');
  });

  it('rejects /me without a token', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
  });

  it('returns the session on /me with a valid token', async () => {
    const res = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${accessToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.user.email).toBe(TEST_EMAIL);
  });
});

describe('Leads workspace scoping (Phase 1)', () => {
  it('rejects GET /api/leads without a token', async () => {
    const res = await request(app).get('/api/leads');
    expect(res.status).toBe(401);
  });

  it('allows the public lead-capture POST without a token', async () => {
    const res = await request(app).post('/api/leads').send({
      name: 'Public Submitter',
      email: TEST_LEAD_EMAIL,
      company: 'Acme Co',
      budget: '$1,000 – $5,000',
      country: 'USA',
      serviceInterest: 'AI Automation',
      message: 'Interested in your automation platform, please reach out soon.',
    });

    expect(res.status).toBe(201);
    expect(res.body.data.email).toBe(TEST_LEAD_EMAIL);
  });
});
