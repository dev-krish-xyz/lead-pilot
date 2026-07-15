import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { format } from 'date-fns';
import {
  ArrowLeft, Trash2, Globe, Mail, Building2,
  MapPin, DollarSign, MessageSquare,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useLead } from '../hooks/useLead';
import { leadsApi } from '../api/leads';
import { LeadStatus, STATUS_LABELS, STATUS_ORDER } from '../types';
import Badge from '../components/ui/Badge';
import ScoreRing from '../components/ui/ScoreRing';
import Spinner from '../components/ui/Spinner';
import ActivityTimeline from '../components/leads/ActivityTimeline';
import AIPanel from '../components/leads/AIPanel';
import EmailDraftPanel from '../components/leads/EmailDraftPanel';

export default function LeadDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lead, loading, error, refetch } = useLead(id!);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleStatusChange = async (status: string) => {
    if (!lead) return;
    setUpdating(true);
    try {
      await leadsApi.updateStatus(lead.id, status as LeadStatus);
      await refetch();
      toast.success(`Status → ${STATUS_LABELS[status as LeadStatus]}`);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!lead) return;
    const confirmed = window.confirm(`Delete lead for ${lead.name}? This cannot be undone.`);
    if (!confirmed) return;
    setDeleting(true);
    try {
      await leadsApi.delete(lead.id);
      toast.success('Lead deleted');
      navigate('/app/leads');
    } catch (err) {
      toast.error((err as Error).message);
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center pt-20">
        <Spinner />
      </div>
    );
  }

  if (error || !lead) {
    return (
      <div className="pt-8 text-sm text-red-500">{error ?? 'Lead not found.'}</div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-4">
          {lead.leadScore != null && <ScoreRing score={lead.leadScore} size={60} />}
          <div>
            <h1 className="text-3xl font-bold text-ink-900 tracking-tight">{lead.name}</h1>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span className="text-slate-500 text-sm">{lead.company}</span>
              <span className="text-slate-300 text-sm">·</span>
              <Badge type="status" value={lead.status} />
              {lead.urgency && <Badge type="urgency" value={lead.urgency} />}
              {lead.budgetCategory && <Badge type="budget" value={lead.budgetCategory} />}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <select
            value={lead.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            disabled={updating}
            className="px-3 py-2 text-sm ring-1 ring-slate-900/[0.08] rounded-xl bg-white shadow-soft focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-700 disabled:opacity-60"
          >
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>{STATUS_LABELS[s]}</option>
            ))}
          </select>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-40"
            title="Delete lead"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-3 gap-6">
        {/* Left 2/3 */}
        <div className="col-span-2 space-y-5">
          <Panel title="AI Qualification">
            <AIPanel lead={lead} />
          </Panel>
          <Panel title="Follow-Up Email Draft">
            <EmailDraftPanel draft={lead.emailDraft} />
          </Panel>
          <Panel title="Activity Timeline">
            <ActivityTimeline activities={lead.activities} />
          </Panel>
        </div>

        {/* Right 1/3 */}
        <div className="space-y-5">
          <Panel title="Contact">
            <div className="space-y-3">
              <InfoRow icon={Mail}      label="Email"   value={lead.email}          href={`mailto:${lead.email}`} />
              <InfoRow icon={Building2} label="Company" value={lead.company} />
              {lead.website && (
                <InfoRow icon={Globe} label="Website" value={lead.website} href={lead.website} />
              )}
              <InfoRow icon={MapPin}     label="Country" value={lead.country} />
              <InfoRow icon={DollarSign} label="Budget"  value={lead.budget} />
            </div>
          </Panel>

          <Panel title="Service Interest">
            <p className="text-sm text-slate-700">{lead.serviceInterest}</p>
          </Panel>

          <Panel title="Message">
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{lead.message}</p>
          </Panel>

          <div className="text-xs text-slate-400 space-y-1 px-1">
            <div>Created: {format(new Date(lead.createdAt), 'MMM d, yyyy · h:mm a')}</div>
            <div>Updated: {format(new Date(lead.updatedAt), 'MMM d, yyyy · h:mm a')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl p-6">
      <h2 className="text-sm font-semibold text-ink-900 mb-4">{title}</h2>
      {children}
    </div>
  );
}

function InfoRow({
  icon: Icon, label, value, href,
}: {
  icon: React.ElementType; label: string; value: string; href?: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
      <div className="min-w-0">
        <div className="text-xs text-slate-400">{label}</div>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-brand-600 hover:underline break-all"
          >
            {value}
          </a>
        ) : (
          <div className="text-sm text-slate-800 break-all">{value}</div>
        )}
      </div>
    </div>
  );
}
