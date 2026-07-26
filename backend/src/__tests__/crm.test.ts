import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';

process.env.GROQ_API_KEY = '';

import app from '../app';
import { prisma } from '../lib/prisma';

const OWNER_EMAIL = `phase2-owner-${Date.now()}@example.com`;
const OTHER_EMAIL = `phase2-other-${Date.now()}@example.com`;
const PASSWORD = 'correct-horse-battery-staple';

let ownerToken: string;
let ownerWorkspaceId: string;
let otherToken: string;
let otherWorkspaceId: string;

let customerId: string;
let projectId: string;

// Deleting the Workspace cascades to its Memberships/Customers/Projects/Leads/
// Activities in one shot (see schema.prisma onDelete: Cascade), so cleanup only
// needs the workspace id + the orphaned User row.
async function cleanupWorkspace(workspaceId: string, email: string) {
  await prisma.workspace.deleteMany({ where: { id: workspaceId } });
  await prisma.user.deleteMany({ where: { email } });
}

beforeAll(async () => {
  const ownerRes = await request(app)
    .post('/api/auth/register')
    .send({ email: OWNER_EMAIL, password: PASSWORD, name: 'Owner' });
  ownerToken = ownerRes.body.data.accessToken;
  ownerWorkspaceId = ownerRes.body.data.workspace.id;

  const otherRes = await request(app)
    .post('/api/auth/register')
    .send({ email: OTHER_EMAIL, password: PASSWORD, name: 'Other' });
  otherToken = otherRes.body.data.accessToken;
  otherWorkspaceId = otherRes.body.data.workspace.id;
});

afterAll(async () => {
  await cleanupWorkspace(ownerWorkspaceId, OWNER_EMAIL);
  await cleanupWorkspace(otherWorkspaceId, OTHER_EMAIL);
  await prisma.$disconnect();
});

describe('Customers (Phase 2)', () => {
  it('creates a customer', async () => {
    const res = await request(app)
      .post('/api/customers')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ company: 'Acme Co', contact: 'Jane Doe', email: 'jane@acme.test', plan: 'Enterprise', mrr: 4200 });

    expect(res.status).toBe(201);
    expect(res.body.data.company).toBe('Acme Co');
    expect(res.body.data.health).toBe('HEALTHY');
    customerId = res.body.data.id;
  });

  it('lists customers for the owner workspace', async () => {
    const res = await request(app).get('/api/customers').set('Authorization', `Bearer ${ownerToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.some((c: { id: string }) => c.id === customerId)).toBe(true);
  });

  it('does not leak customers across workspaces', async () => {
    const list = await request(app).get('/api/customers').set('Authorization', `Bearer ${otherToken}`);
    expect(list.body.data.some((c: { id: string }) => c.id === customerId)).toBe(false);

    const byId = await request(app).get(`/api/customers/${customerId}`).set('Authorization', `Bearer ${otherToken}`);
    expect(byId.status).toBe(404);
  });

  it('updates a customer', async () => {
    const res = await request(app)
      .patch(`/api/customers/${customerId}`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ health: 'AT_RISK', mrr: 5000 });
    expect(res.status).toBe(200);
    expect(res.body.data.health).toBe('AT_RISK');
    expect(res.body.data.mrr).toBe(5000);
  });
});

describe('Projects (Phase 2)', () => {
  it('rejects a project referencing a customer from another workspace', async () => {
    const res = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${otherToken}`)
      .send({ customerId, name: 'Cross-tenant project', owner: 'Nobody' });
    expect(res.status).toBe(400);
  });

  it('creates a project under the customer', async () => {
    const res = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ customerId, name: 'Website Revamp', owner: 'Jane Doe' });
    expect(res.status).toBe(201);
    expect(res.body.data.status).toBe('PLANNING');
    projectId = res.body.data.id;
  });

  it('filters projects by customerId', async () => {
    const res = await request(app)
      .get('/api/projects')
      .query({ customerId })
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.every((p: { customerId: string }) => p.customerId === customerId)).toBe(true);
  });

  it('updates project status and logs a STATUS_UPDATED activity', async () => {
    const res = await request(app)
      .patch(`/api/projects/${projectId}`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ status: 'IN_PROGRESS' });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('IN_PROGRESS');

    const detail = await request(app)
      .get(`/api/projects/${projectId}`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(detail.body.data.activities.some((a: { type: string }) => a.type === 'STATUS_UPDATED')).toBe(true);
  });
});

describe('Customer delete guard (Phase 2)', () => {
  it('blocks deleting a customer with an active project', async () => {
    const res = await request(app)
      .delete(`/api/customers/${customerId}`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(res.status).toBe(409);
  });

  it('allows deleting the customer once its project is gone', async () => {
    const delProject = await request(app)
      .delete(`/api/projects/${projectId}`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(delProject.status).toBe(200);

    const delCustomer = await request(app)
      .delete(`/api/customers/${customerId}`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(delCustomer.status).toBe(200);
  });
});
