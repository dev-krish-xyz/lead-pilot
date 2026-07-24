// ─────────────────────────────────────────────────────────────────────────────
// Mock data layer. Powers the UI while the backend endpoints are being built.
// Every export here is designed to be swapped for a real API call 1:1 later.
// ─────────────────────────────────────────────────────────────────────────────

import type { TagColor } from '../components/ui/Tag';

// ── Analytics ─────────────────────────────────────────────────────────────────

export const revenueByMonth = [
  { month: 'Jan', value: 42 }, { month: 'Feb', value: 51 }, { month: 'Mar', value: 48 },
  { month: 'Apr', value: 63 }, { month: 'May', value: 72 }, { month: 'Jun', value: 69 },
  { month: 'Jul', value: 88 }, { month: 'Aug', value: 94 }, { month: 'Sep', value: 81 },
  { month: 'Oct', value: 103 }, { month: 'Nov', value: 118 }, { month: 'Dec', value: 132 },
];

export const funnel = [
  { stage: 'Leads', value: 1284, color: 'brand' as TagColor },
  { stage: 'Qualified', value: 742, color: 'violet' as TagColor },
  { stage: 'Contacted', value: 418, color: 'blue' as TagColor },
  { stage: 'Proposal', value: 196, color: 'amber' as TagColor },
  { stage: 'Won', value: 87, color: 'emerald' as TagColor },
];

export const topSources = [
  { source: 'Organic Search', value: 38 },
  { source: 'Referrals', value: 27 },
  { source: 'Paid Ads', value: 19 },
  { source: 'Direct', value: 16 },
];

// ── Customers ─────────────────────────────────────────────────────────────────

export type Health = 'Healthy' | 'At Risk' | 'Churning';
export const HEALTH_COLOR: Record<Health, TagColor> = {
  Healthy: 'emerald', 'At Risk': 'amber', Churning: 'red',
};

export interface Customer {
  id: string;
  company: string;
  contact: string;
  email: string;
  plan: string;
  mrr: number;
  health: Health;
  since: string;
}

export const customers: Customer[] = [
  { id: 'c1', company: 'Northwind Analytics', contact: 'Sarah Chen',   email: 'sarah@northwind.io',  plan: 'Enterprise', mrr: 4800, health: 'Healthy',  since: '2024-02-11' },
  { id: 'c2', company: 'Acme Corp',           contact: 'Marcus Kane',  email: 'marcus@acme.com',     plan: 'Growth',     mrr: 1200, health: 'Healthy',  since: '2024-05-03' },
  { id: 'c3', company: 'Lumen Health',        contact: 'Ava Rodriguez',email: 'ava@lumenhealth.com', plan: 'Growth',     mrr: 990,  health: 'At Risk',  since: '2023-11-19' },
  { id: 'c4', company: 'Vertex Labs',         contact: 'James Doyle',  email: 'james@vertex.dev',    plan: 'Enterprise', mrr: 6200, health: 'Healthy',  since: '2023-08-27' },
  { id: 'c5', company: 'Quantic',             contact: 'Renu Iyer',    email: 'renu@quantic.ai',     plan: 'Starter',    mrr: 0,    health: 'Churning', since: '2024-09-14' },
  { id: 'c6', company: 'Helio Systems',       contact: 'Tom Becker',   email: 'tom@helio.sh',        plan: 'Growth',     mrr: 1450, health: 'Healthy',  since: '2024-01-30' },
  { id: 'c7', company: 'Basecraft',           contact: 'Lena Ford',    email: 'lena@basecraft.co',   plan: 'Growth',     mrr: 1100, health: 'At Risk',  since: '2024-06-22' },
  { id: 'c8', company: 'Meridian',            contact: 'Owen Park',    email: 'owen@meridian.io',    plan: 'Enterprise', mrr: 5300, health: 'Healthy',  since: '2023-05-08' },
];

// ── Projects ──────────────────────────────────────────────────────────────────

export type ProjectStatus = 'Planning' | 'In Progress' | 'Review' | 'Delivered';
export const PROJECT_COLOR: Record<ProjectStatus, TagColor> = {
  Planning: 'slate', 'In Progress': 'brand', Review: 'amber', Delivered: 'emerald',
};

export interface Project {
  id: string;
  name: string;
  customer: string;
  owner: string;
  status: ProjectStatus;
  progress: number;
  due: string;
}

export const projects: Project[] = [
  { id: 'p1', name: 'AI Automation Rollout', customer: 'Northwind Analytics', owner: 'Priya N.',  status: 'In Progress', progress: 68, due: '2026-08-14' },
  { id: 'p2', name: 'Website Rebuild',        customer: 'Acme Corp',           owner: 'Diego M.',  status: 'Review',      progress: 90, due: '2026-07-30' },
  { id: 'p3', name: 'Data Pipeline',          customer: 'Vertex Labs',         owner: 'Priya N.',  status: 'Planning',    progress: 12, due: '2026-09-05' },
  { id: 'p4', name: 'Mobile App v2',          customer: 'Helio Systems',       owner: 'Sam W.',    status: 'In Progress', progress: 44, due: '2026-08-28' },
  { id: 'p5', name: 'Analytics Dashboard',    customer: 'Meridian',            owner: 'Diego M.',  status: 'Delivered',   progress: 100, due: '2026-07-01' },
  { id: 'p6', name: 'CRM Integration',        customer: 'Basecraft',           owner: 'Sam W.',    status: 'Planning',    progress: 5,  due: '2026-09-20' },
];

// ── Invoices ──────────────────────────────────────────────────────────────────

export type InvoiceStatus = 'Paid' | 'Due' | 'Overdue' | 'Draft';
export const INVOICE_COLOR: Record<InvoiceStatus, TagColor> = {
  Paid: 'emerald', Due: 'blue', Overdue: 'red', Draft: 'slate',
};

export interface Invoice {
  id: string;
  number: string;
  customer: string;
  amount: number;
  status: InvoiceStatus;
  issued: string;
  dueDate: string;
}

export const invoices: Invoice[] = [
  { id: 'i1', number: 'INV-1042', customer: 'Northwind Analytics', amount: 14400, status: 'Paid',    issued: '2026-06-01', dueDate: '2026-06-15' },
  { id: 'i2', number: 'INV-1043', customer: 'Vertex Labs',         amount: 18600, status: 'Paid',    issued: '2026-06-03', dueDate: '2026-06-17' },
  { id: 'i3', number: 'INV-1044', customer: 'Acme Corp',           amount: 3600,  status: 'Due',     issued: '2026-07-10', dueDate: '2026-07-24' },
  { id: 'i4', number: 'INV-1045', customer: 'Lumen Health',        amount: 2970,  status: 'Overdue', issued: '2026-06-20', dueDate: '2026-07-04' },
  { id: 'i5', number: 'INV-1046', customer: 'Helio Systems',       amount: 4350,  status: 'Due',     issued: '2026-07-15', dueDate: '2026-07-29' },
  { id: 'i6', number: 'INV-1047', customer: 'Meridian',            amount: 15900, status: 'Draft',   issued: '2026-07-22', dueDate: '2026-08-05' },
];

// ── Proposals ─────────────────────────────────────────────────────────────────

export type ProposalStatus = 'Draft' | 'Sent' | 'Viewed' | 'Accepted' | 'Declined';
export const PROPOSAL_COLOR: Record<ProposalStatus, TagColor> = {
  Draft: 'slate', Sent: 'blue', Viewed: 'violet', Accepted: 'emerald', Declined: 'red',
};

export interface Proposal {
  id: string;
  title: string;
  customer: string;
  value: number;
  status: ProposalStatus;
  updated: string;
}

export const proposals: Proposal[] = [
  { id: 'pr1', title: 'AI Automation Package',    customer: 'Northwind Analytics', value: 48000, status: 'Accepted', updated: '2026-07-18' },
  { id: 'pr2', title: 'Enterprise Data Platform', customer: 'Vertex Labs',         value: 72000, status: 'Viewed',   updated: '2026-07-21' },
  { id: 'pr3', title: 'Website + Brand Refresh',  customer: 'Acme Corp',           value: 26000, status: 'Sent',     updated: '2026-07-20' },
  { id: 'pr4', title: 'Mobile App Build',         customer: 'Helio Systems',       value: 54000, status: 'Draft',    updated: '2026-07-23' },
  { id: 'pr5', title: 'CRM Integration',          customer: 'Basecraft',           value: 18000, status: 'Declined', updated: '2026-07-12' },
];

// ── Meetings ──────────────────────────────────────────────────────────────────

export interface Meeting {
  id: string;
  title: string;
  customer: string;
  when: string;
  duration: string;
  attendees: string[];
  aiPrep: string;
}

export const meetings: Meeting[] = [
  { id: 'm1', title: 'Discovery Call', customer: 'Vertex Labs', when: '2026-07-24T15:00:00', duration: '30 min', attendees: ['James Doyle', 'You'], aiPrep: 'High-intent enterprise lead. Focus on data-pipeline pain points and the AI automation package. Budget confirmed at $72k.' },
  { id: 'm2', title: 'Proposal Review', customer: 'Acme Corp', when: '2026-07-24T17:30:00', duration: '45 min', attendees: ['Marcus Kane', 'You'], aiPrep: 'Walk through the website + brand refresh scope. Marcus flagged timeline concerns — lead with the 6-week delivery plan.' },
  { id: 'm3', title: 'Quarterly Business Review', customer: 'Northwind Analytics', when: '2026-07-25T14:00:00', duration: '60 min', attendees: ['Sarah Chen', 'Priya N.', 'You'], aiPrep: 'Healthy account, 68% through rollout. Present adoption metrics and tee up the analytics dashboard upsell.' },
  { id: 'm4', title: 'Renewal Check-in', customer: 'Lumen Health', when: '2026-07-26T16:00:00', duration: '30 min', attendees: ['Ava Rodriguez', 'You'], aiPrep: 'At-risk account. Usage down 22% MoM. Address support backlog before raising renewal.' },
];

// ── Tasks ─────────────────────────────────────────────────────────────────────

export type TaskStatus = 'Todo' | 'In Progress' | 'Done';
export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: 'Low' | 'Medium' | 'High';
  due: string;
  aiSuggested?: boolean;
  linked?: string;
}

export const tasks: Task[] = [
  { id: 't1', title: 'Send follow-up to Vertex Labs after discovery call', status: 'Todo', priority: 'High', due: '2026-07-24', aiSuggested: true, linked: 'Vertex Labs' },
  { id: 't2', title: 'Finalize AI Automation proposal for Helio', status: 'In Progress', priority: 'High', due: '2026-07-25', linked: 'Helio Systems' },
  { id: 't3', title: 'Prepare QBR deck for Northwind', status: 'In Progress', priority: 'Medium', due: '2026-07-25', aiSuggested: true, linked: 'Northwind Analytics' },
  { id: 't4', title: 'Chase overdue invoice INV-1045', status: 'Todo', priority: 'Medium', due: '2026-07-24', linked: 'Lumen Health' },
  { id: 't5', title: 'Onboard Basecraft to project workspace', status: 'Todo', priority: 'Low', due: '2026-07-28', linked: 'Basecraft' },
  { id: 't6', title: 'Review and send Acme website proposal', status: 'Done', priority: 'High', due: '2026-07-20', linked: 'Acme Corp' },
];

// ── AI Agents ─────────────────────────────────────────────────────────────────

export interface Agent {
  id: string;
  name: string;
  role: string;
  enabled: boolean;
  runs: number;
  lastRun: string;
}

export const agents: Agent[] = [
  { id: 'a1', name: 'Lead Qualifier',   role: 'Scores and enriches every inbound lead in real time.', enabled: true,  runs: 1284, lastRun: '2 min ago' },
  { id: 'a2', name: 'Follow-up Writer', role: 'Drafts personalized follow-up emails after each touch.', enabled: true,  runs: 942,  lastRun: '11 min ago' },
  { id: 'a3', name: 'Meeting Prepper',  role: 'Builds a briefing before every scheduled call.',        enabled: true,  runs: 318,  lastRun: '1 hr ago' },
  { id: 'a4', name: 'Churn Watcher',    role: 'Flags at-risk accounts from usage + sentiment signals.', enabled: false, runs: 74,   lastRun: '3 days ago' },
  { id: 'a5', name: 'Invoice Chaser',   role: 'Nudges customers on due and overdue invoices.',          enabled: false, runs: 41,   lastRun: '5 days ago' },
];

// ── Knowledge Base ────────────────────────────────────────────────────────────

export type KbStatus = 'Indexed' | 'Training' | 'Failed';
export const KB_COLOR: Record<KbStatus, TagColor> = {
  Indexed: 'emerald', Training: 'amber', Failed: 'red',
};

export interface KbSource {
  id: string;
  name: string;
  type: 'Website' | 'Document' | 'FAQ' | 'Notion';
  chunks: number;
  status: KbStatus;
  updated: string;
}

export const kbSources: KbSource[] = [
  { id: 'k1', name: 'leadpilot.ai (marketing site)', type: 'Website',  chunks: 214, status: 'Indexed',  updated: '2026-07-22' },
  { id: 'k2', name: 'Product Documentation',         type: 'Document', chunks: 486, status: 'Indexed',  updated: '2026-07-20' },
  { id: 'k3', name: 'Sales Playbook.pdf',            type: 'Document', chunks: 92,  status: 'Indexed',  updated: '2026-07-15' },
  { id: 'k4', name: 'Support FAQ',                   type: 'FAQ',      chunks: 63,  status: 'Training', updated: '2026-07-24' },
  { id: 'k5', name: 'Engineering Wiki',              type: 'Notion',   chunks: 0,   status: 'Failed',   updated: '2026-07-23' },
];

// ── Documents ─────────────────────────────────────────────────────────────────

export interface Doc {
  id: string;
  name: string;
  type: 'PDF' | 'DOCX' | 'XLSX' | 'Contract';
  customer: string;
  owner: string;
  size: string;
  updated: string;
}

export const documents: Doc[] = [
  { id: 'd1', name: 'Northwind — MSA.pdf',            type: 'Contract', customer: 'Northwind Analytics', owner: 'You',      size: '284 KB', updated: '2026-07-18' },
  { id: 'd2', name: 'Vertex — SOW.docx',              type: 'DOCX',     customer: 'Vertex Labs',         owner: 'Priya N.', size: '96 KB',  updated: '2026-07-21' },
  { id: 'd3', name: 'Acme — Proposal.pdf',            type: 'PDF',      customer: 'Acme Corp',           owner: 'You',      size: '1.2 MB', updated: '2026-07-20' },
  { id: 'd4', name: 'Q3 Revenue Forecast.xlsx',       type: 'XLSX',     customer: '—',                   owner: 'Diego M.', size: '412 KB', updated: '2026-07-19' },
  { id: 'd5', name: 'Helio — Project Brief.pdf',      type: 'PDF',      customer: 'Helio Systems',       owner: 'Sam W.',   size: '640 KB', updated: '2026-07-22' },
];

// ── Integrations ──────────────────────────────────────────────────────────────

export interface Integration {
  id: string;
  name: string;
  category: string;
  description: string;
  connected: boolean;
}

export const integrations: Integration[] = [
  { id: 'g1', name: 'Slack',       category: 'Notifications', description: 'Hot-lead alerts and team notifications.',      connected: true },
  { id: 'g2', name: 'n8n',         category: 'Automation',    description: 'Fire workflows on every pipeline event.',      connected: true },
  { id: 'g3', name: 'Gmail',       category: 'Email',         description: 'Send and track AI-drafted follow-ups.',        connected: true },
  { id: 'g4', name: 'HubSpot',     category: 'CRM',           description: 'Two-way sync of contacts and deals.',          connected: false },
  { id: 'g5', name: 'Salesforce',  category: 'CRM',           description: 'Sync accounts, opportunities and activity.',   connected: false },
  { id: 'g6', name: 'Stripe',      category: 'Billing',       description: 'Invoicing, payments and revenue data.',        connected: false },
  { id: 'g7', name: 'Google Calendar', category: 'Calendar',  description: 'Auto-schedule and prep every meeting.',        connected: true },
  { id: 'g8', name: 'Notion',      category: 'Knowledge',     description: 'Index workspace pages into the knowledge base.', connected: false },
];

// ── Workflows ─────────────────────────────────────────────────────────────────

export interface Workflow {
  id: string;
  name: string;
  trigger: string;
  steps: string[];
  enabled: boolean;
  runs: number;
}

export const workflows: Workflow[] = [
  { id: 'w1', name: 'New Lead → Qualify → Alert', trigger: 'Lead created', steps: ['AI Qualify', 'Score ≥ 80?', 'Slack alert', 'Draft email'], enabled: true, runs: 1284 },
  { id: 'w2', name: 'Won Deal → Onboard', trigger: 'Deal won', steps: ['Create customer', 'Spin up project', 'Send welcome', 'Assign owner'], enabled: true, runs: 87 },
  { id: 'w3', name: 'Invoice Overdue → Chase', trigger: 'Invoice overdue', steps: ['Wait 3 days', 'AI reminder', 'Notify owner'], enabled: false, runs: 24 },
];

// ── Team / Organization ───────────────────────────────────────────────────────

export interface Member {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member' | 'Viewer';
  status: 'Active' | 'Invited';
}

export const team: Member[] = [
  { id: 'u1', name: 'You',        email: 'enigmatic.coder.075@gmail.com', role: 'Owner',  status: 'Active' },
  { id: 'u2', name: 'Priya Nair', email: 'priya@leadpilot.ai',           role: 'Admin',  status: 'Active' },
  { id: 'u3', name: 'Diego Mar.', email: 'diego@leadpilot.ai',           role: 'Member', status: 'Active' },
  { id: 'u4', name: 'Sam Wright', email: 'sam@leadpilot.ai',             role: 'Member', status: 'Active' },
  { id: 'u5', name: 'Alex Lee',   email: 'alex@leadpilot.ai',            role: 'Viewer', status: 'Invited' },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

export const currency = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
