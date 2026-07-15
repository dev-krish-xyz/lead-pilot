// Re-export Prisma enums so application code imports from one place
export { LeadStatus, ActivityType } from '@prisma/client';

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
