// ── Enums (mirrors backend Prisma schema) ─────────────────────────────────────

export type LeadStatus =
  | 'NEW'
  | 'QUALIFIED'
  | 'CONTACTED'
  | 'PROPOSAL_SENT'
  | 'WON'
  | 'LOST';

export type ActivityType =
  | 'LEAD_CREATED'
  | 'AI_QUALIFIED'
  | 'STATUS_UPDATED'
  | 'EMAIL_DRAFTED'
  | 'SLACK_NOTIFIED';

// ── Domain Models ─────────────────────────────────────────────────────────────

export interface Activity {
  id: string;
  leadId: string;
  type: ActivityType;
  message: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  website?: string;
  budget: string;
  country: string;
  serviceInterest: string;
  message: string;
  status: LeadStatus;
  // AI fields (Phase 2)
  leadScore?: number;
  industry?: string;
  companySize?: string;
  budgetCategory?: string;
  urgency?: string;
  painPoints: string[];
  recommendedService?: string;
  aiSummary?: string;
  emailDraft?: string;
  createdAt: string;
  updatedAt: string;
  activities: Activity[];
}

export interface DashboardStats {
  total: number;
  hot: number;
  qualified: number;
  averageScore: number;
  byStatus: Record<string, number>;
}

// ── Form / Request Types ──────────────────────────────────────────────────────

export interface CreateLeadFormData {
  name: string;
  email: string;
  company: string;
  website?: string;
  budget: string;
  country: string;
  serviceInterest: string;
  message: string;
}

// ── API Response Types ────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface PaginatedLeads {
  success: boolean;
  data: Lead[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ── UI Helper Constants ───────────────────────────────────────────────────────

export const STATUS_LABELS: Record<LeadStatus, string> = {
  NEW: 'New',
  QUALIFIED: 'Qualified',
  CONTACTED: 'Contacted',
  PROPOSAL_SENT: 'Proposal Sent',
  WON: 'Won',
  LOST: 'Lost',
};

export const STATUS_ORDER: LeadStatus[] = [
  'NEW',
  'QUALIFIED',
  'CONTACTED',
  'PROPOSAL_SENT',
  'WON',
  'LOST',
];

export const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000+',
];

export const SERVICE_OPTIONS = [
  'AI Automation',
  'Web Development',
  'Mobile App',
  'E-commerce',
  'SaaS Platform',
  'API Integration',
  'Data Analytics',
  'Consulting',
];
