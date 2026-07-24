import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Users, Flame, TrendingUp, CheckCircle } from 'lucide-react';
import { useStats } from '../hooks/useStats';
import { useLeads } from '../hooks/useLeads';
import StatCard from '../components/ui/StatCard';
import Badge from '../components/ui/Badge';
import ScoreRing from '../components/ui/ScoreRing';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import { STATUS_LABELS } from '../types';

export default function DashboardPage() {
  const { stats, loading: statsLoading } = useStats();
  const { data: recent, loading: leadsLoading } = useLeads({ limit: 6 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-ink-900 tracking-tight">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">AI-powered lead qualification overview</p>
      </div>

      {/* Stat Cards */}
      {statsLoading ? (
        <div className="flex justify-center py-8"><Spinner /></div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Leads"
            value={stats?.total ?? 0}
            icon={Users}
            color="blue"
            subtitle="All time"
          />
          <StatCard
            label="Hot Leads"
            value={stats?.hot ?? 0}
            icon={Flame}
            color="amber"
            subtitle="Score ≥ 80"
          />
          <StatCard
            label="Avg. Score"
            value={stats?.averageScore ? `${stats.averageScore}` : '—'}
            icon={TrendingUp}
            color="violet"
            subtitle="AI qualified leads"
          />
          <StatCard
            label="Qualified"
            value={stats?.qualified ?? 0}
            icon={CheckCircle}
            color="emerald"
            subtitle="Past NEW status"
          />
        </div>
      )}

      {/* Pipeline Breakdown */}
      {stats && Object.keys(stats.byStatus).length > 0 && (
        <div className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-ink-900 mb-4">Pipeline Breakdown</h2>
          <div className="flex gap-2 flex-wrap">
            {Object.entries(stats.byStatus).map(([s, count]) => (
              <Link
                key={s}
                to={`/app/pipeline`}
                className="flex items-center gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 ring-1 ring-slate-900/[0.04] rounded-xl transition-colors"
              >
                <Badge type="status" value={s} />
                <span className="text-sm font-bold text-ink-900 tabular-nums">{count}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Recent Leads */}
      <div className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-900/[0.06]">
          <h2 className="text-sm font-semibold text-ink-900">Recent Leads</h2>
          <Link to="/app/leads" className="text-xs text-brand-600 hover:text-brand-700 font-semibold">
            View all →
          </Link>
        </div>

        {leadsLoading ? (
          <div className="flex justify-center py-8"><Spinner /></div>
        ) : !recent?.data.length ? (
          <EmptyState
            icon={Users}
            title="No leads yet"
            description="Submit the first lead using the form."
            action={
              <a
                href="/submit"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-ink-900 text-white text-sm font-medium rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all"
              >
                Open Lead Form
              </a>
            }
          />
        ) : (
          <div className="divide-y divide-slate-50">
            {recent.data.map((lead) => (
              <Link
                key={lead.id}
                to={`/app/leads/${lead.id}`}
                className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-ink-900 truncate">{lead.name}</div>
                  <div className="text-xs text-slate-400 truncate">
                    {lead.company} · {lead.serviceInterest}
                  </div>
                </div>
                {lead.leadScore != null && <ScoreRing score={lead.leadScore} size={36} />}
                <Badge type="status" value={lead.status} />
                <div className="text-xs text-slate-400 w-16 text-right flex-shrink-0">
                  {format(new Date(lead.createdAt), 'MMM d')}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
