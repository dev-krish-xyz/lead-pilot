import { useState, useEffect } from 'react';
import { leadsApi } from '../api/leads';
import { DashboardStats } from '../types';

export function useStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    leadsApi
      .getStats()
      .then((res) => setStats(res.data))
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading, error };
}
