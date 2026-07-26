// Re-export Prisma enums so application code imports from one place
export { LeadStatus, ActivityType, CustomerHealth, ProjectStatus } from '@prisma/client';

// ── Request DTOs ──────────────────────────────────────────────────────────────

export interface CreateLeadDto {
  name: string;
  email: string;
  company: string;
  website?: string;
  budget: string;
  country: string;
  serviceInterest: string;
  message: string;
}

export interface UpdateLeadStatusDto {
  status: string;
}

// ── Query Params ──────────────────────────────────────────────────────────────

export interface LeadQueryParams {
  page?: string;
  limit?: string;
  status?: string;
  search?: string;
  minScore?: string;
  maxScore?: string;
}

// ── API Shapes ────────────────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ── Dashboard ─────────────────────────────────────────────────────────────────

export interface DashboardStats {
  total: number;
  hot: number;
  qualified: number;
  averageScore: number;
  byStatus: Record<string, number>;
}

// ── Customers ─────────────────────────────────────────────────────────────────

export interface CreateCustomerDto {
  company: string;
  contact: string;
  email: string;
  plan: string;
  mrr: number;
  health?: string;
  since?: string;
}

export interface UpdateCustomerDto {
  company?: string;
  contact?: string;
  email?: string;
  plan?: string;
  mrr?: number;
  health?: string;
  since?: string;
}

export interface CustomerQueryParams {
  page?: string;
  limit?: string;
  health?: string;
  search?: string;
}

// ── Projects ──────────────────────────────────────────────────────────────────

export interface CreateProjectDto {
  customerId: string;
  name: string;
  owner: string;
  status?: string;
  progress?: number;
  due?: string;
}

export interface UpdateProjectDto {
  name?: string;
  owner?: string;
  status?: string;
  progress?: number;
  due?: string;
}

export interface ProjectQueryParams {
  page?: string;
  limit?: string;
  status?: string;
  customerId?: string;
  search?: string;
}
