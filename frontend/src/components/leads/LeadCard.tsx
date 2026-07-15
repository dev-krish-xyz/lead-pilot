import { Link } from 'react-router-dom';
import { Lead } from '../../types';
import ScoreRing from '../ui/ScoreRing';
import { Building2, DollarSign } from 'lucide-react';

export default function LeadCard({ lead }: { lead: Lead }) {
  return (
    <Link
      to={`/app/leads/${lead.id}`}
      className="block bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-xl p-3.5 hover:ring-brand-300 hover:shadow-card hover:-translate-y-0.5 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-2.5">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-ink-900 truncate">{lead.name}</div>
          <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
            <Building2 className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{lead.company}</span>
          </div>
        </div>
        {lead.leadScore != null && <ScoreRing score={lead.leadScore} size={38} />}
      </div>

      <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
        <DollarSign className="w-3 h-3 flex-shrink-0" />
        <span className="truncate">{lead.budget}</span>
      </div>
      <div className="text-xs text-slate-500 truncate">{lead.serviceInterest}</div>

      {lead.painPoints.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {lead.painPoints.slice(0, 2).map((p, i) => (
            <span key={i} className="px-1.5 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">
              {p}
            </span>
          ))}
          {lead.painPoints.length > 2 && (
            <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 text-xs rounded">
              +{lead.painPoints.length - 2}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
