import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Search, ChevronLeft, ChevronRight, ExternalLink, Users } from 'lucide-react';
import { Lead, STATUS_LABELS, STATUS_ORDER } from '../../types';
import { useLeads } from '../../hooks/useLeads';
import Badge from '../ui/Badge';
import ScoreRing from '../ui/ScoreRing';
import Spinner from '../ui/Spinner';
import EmptyState from '../ui/EmptyState';

export default function LeadTable() {
  const [page, setPage]           = useState(1);
  const [search, setSearch]       = useState('');
  const [status, setStatus]       = useState('');
  const [liveSearch, setLiveSearch] = useState('');
  const timerRef                  = useRef<ReturnType<typeof setTimeout>>();

  const handleSearch = (v: string) => {
    setSearch(v);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { setLiveSearch(v); setPage(1); }, 300);
  };

  const { data, loading, error } = useLeads({
    page,
    limit: 10,
    status:  status    || undefined,
    search:  liveSearch || undefined,
  });

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-52">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search name, email or company..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm ring-1 ring-slate-900/[0.08] rounded-xl bg-white shadow-soft focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          className="px-3 py-2.5 text-sm ring-1 ring-slate-900/[0.08] rounded-xl bg-white shadow-soft focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-600"
        >
          <option value="">All Statuses</option>
          {STATUS_ORDER.map((s) => (
            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16"><Spinner /></div>
        ) : error ? (
          <div className="text-center py-16 text-red-500 text-sm">{error}</div>
        ) : !data?.data.length ? (
          <EmptyState
            icon={Users}
            title="No leads found"
            description={search || status ? 'Try adjusting your search or filters.' : 'No leads yet. Use the form to submit one.'}
          />
        ) : (
          <>
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-900/[0.06] bg-slate-50/70">
                  {['Lead', 'Score', 'Status', 'Budget', 'Service', 'Submitted', ''].map((h, i) => (
                    <th
                      key={i}
                      className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {data.data.map((lead) => (
                  <LeadRow key={lead.id} lead={lead} />
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>

      {/* Pagination */}
      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>
            {data.total} lead{data.total !== 1 ? 's' : ''}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs">
              Page {page} of {data.totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
              disabled={page === data.totalPages}
              className="p-1.5 rounded hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function LeadRow({ lead }: { lead: Lead }) {
  return (
    <tr className="hover:bg-slate-50 transition-colors group">
      <td className="px-4 py-3">
        <div className="font-semibold text-ink-900 text-sm">{lead.name}</div>
        <div className="text-xs text-slate-400">
          {lead.company} · {lead.country}
        </div>
      </td>
      <td className="px-4 py-3">
        {lead.leadScore != null ? (
          <ScoreRing score={lead.leadScore} size={36} />
        ) : (
          <span className="text-xs text-slate-300">—</span>
        )}
      </td>
      <td className="px-4 py-3">
        <Badge type="status" value={lead.status} />
      </td>
      <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{lead.budget}</td>
      <td className="px-4 py-3 text-sm text-slate-600 max-w-[140px] truncate">{lead.serviceInterest}</td>
      <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">
        {format(new Date(lead.createdAt), 'MMM d, yyyy')}
      </td>
      <td className="px-4 py-3">
        <Link
          to={`/app/leads/${lead.id}`}
          className="p-1.5 text-slate-300 group-hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors inline-flex"
        >
          <ExternalLink className="w-4 h-4" />
        </Link>
      </td>
    </tr>
  );
}
