import {
  Lead,
  CreateLeadFormData,
  ApiResponse,
  DashboardStats,
  PaginatedLeads,
  LeadStatus,
} from '../types';

const BASE = import.meta.env.VITE_API_URL ?? '/api';

// Generic fetch wrapper with error handling
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const json = await res.json().catch(() => ({ success: false, error: 'Invalid JSON response' }));

  if (!res.ok) {
    throw new Error(json.error ?? `HTTP ${res.status}`);
  }

  return json as T;
}

// ── Lead CRUD ─────────────────────────────────────────────────────────────────

export const leadsApi = {
  getStats: () =>
    request<ApiResponse<DashboardStats>>('/leads/stats'),

  getAll: (params?: Record<string, string>) => {
    const qs = params ? '?' + new URLSearchParams(params).toString() : '';
    return request<PaginatedLeads>(`/leads${qs}`);
  },

  getById: (id: string) =>
    request<ApiResponse<Lead>>(`/leads/${id}`),

  create: (data: CreateLeadFormData) =>
    request<ApiResponse<Lead>>('/leads', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateStatus: (id: string, status: LeadStatus) =>
    request<ApiResponse<Lead>>(`/leads/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  delete: (id: string) =>
    request<{ success: boolean; message: string }>(`/leads/${id}`, {
      method: 'DELETE',
    }),
};
