import { useState, useEffect, useCallback } from 'react';
import { leadsApi } from '../api/leads';
import { PaginatedLeads } from '../types';

interface UseLeadsParams {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  minScore?: string;
  maxScore?: string;
}

export function useLeads(params: UseLeadsParams = {}) {
  const { page = 1, limit = 10, status, search, minScore, maxScore } = params;

  const [data, setData] = useState<PaginatedLeads | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const q: Record<string, string> = {
        page: String(page),
        limit: String(limit),
      };
      if (status)   q.status   = status;
      if (search)   q.search   = search;
      if (minScore) q.minScore = minScore;
      if (maxScore) q.maxScore = maxScore;

      const result = await leadsApi.getAll(q);
      setData(result);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [page, limit, status, search, minScore, maxScore]);

  useEffect(() => { refetch(); }, [refetch]);

  return { data, loading, error, refetch };
}
