import { useLeads } from '../hooks/useLeads';
import LeadCard from '../components/leads/LeadCard';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import { Lead, LeadStatus, STATUS_LABELS, STATUS_ORDER } from '../types';
import { Kanban } from 'lucide-react';
import clsx from 'clsx';

const COLUMN_CLS: Record<LeadStatus, { border: string; bg: string; count: string }> = {
  NEW:           { border: 'border-slate-300',   bg: 'bg-slate-50',    count: 'bg-slate-200    text-slate-700'  },
  QUALIFIED:     { border: 'border-brand-300',   bg: 'bg-brand-50',    count: 'bg-brand-200   text-brand-700'  },
  CONTACTED:     { border: 'border-violet-300',  bg: 'bg-violet-50',   count: 'bg-violet-200  text-violet-800' },
  PROPOSAL_SENT: { border: 'border-amber-300',   bg: 'bg-amber-50',    count: 'bg-amber-200   text-amber-800'  },
  WON:           { border: 'border-emerald-300', bg: 'bg-emerald-50',  count: 'bg-emerald-200 text-emerald-800'},
  LOST:          { border: 'border-red-300',     bg: 'bg-red-50',      count: 'bg-red-200     text-red-800'    },
};

export default function PipelinePage() {
  // Fetch all leads for kanban (limit high)
  const { data, loading } = useLeads({ limit: 100 });

  const byStatus = STATUS_ORDER.reduce<Record<LeadStatus, Lead[]>>((acc, s) => {
    acc[s] = data?.data.filter((l) => l.status === s) ?? [];
    return acc;
  }, {} as Record<LeadStatus, Lead[]>);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold text-ink-900 tracking-tight">Pipeline</h1>
        <p className="text-slate-500 text-sm mt-1">Drag leads between stages in the detail view</p>
      </div>

      {loading ? (
        <div className="flex justify-center pt-12"><Spinner /></div>
      ) : !data?.total ? (
        <EmptyState
          icon={Kanban}
          title="No leads yet"
          description="Submit the first lead to see it appear here."
        />
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STATUS_ORDER.map((status) => {
            const { border, bg, count: countCls } = COLUMN_CLS[status];
            const leads = byStatus[status];

            return (
              <div key={status} className="flex-shrink-0 w-64">
                <div className={clsx('rounded-2xl border p-3 h-full', border, bg)}>
                  {/* Column header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-slate-700">
                      {STATUS_LABELS[status]}
                    </span>
                    <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', countCls)}>
                      {leads.length}
                    </span>
                  </div>

                  {/* Cards */}
                  <div className="space-y-2">
                    {leads.map((lead) => (
                      <LeadCard key={lead.id} lead={lead} />
                    ))}
                    {leads.length === 0 && (
                      <div className="text-center py-8 text-xs text-slate-400">
                        No leads
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
