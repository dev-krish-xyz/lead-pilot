import { Lead } from '../../types';
import ScoreRing from '../ui/ScoreRing';
import Badge from '../ui/Badge';

interface FieldProps {
  label: string;
  value?: string | null;
  children?: React.ReactNode;
  wide?: boolean;
}

function Field({ label, value, children, wide }: FieldProps) {
  return (
    <div className={wide ? 'col-span-2' : ''}>
      <div className="text-xs font-medium text-slate-400 mb-1">{label}</div>
      {children ?? <div className="text-sm text-slate-800">{value ?? '—'}</div>}
    </div>
  );
}

export default function AIPanel({ lead }: { lead: Lead }) {
  if (!lead.leadScore) {
    return (
      <div className="text-center py-8 text-sm text-slate-400">
        AI qualification pending.
        <br />
        <span className="text-xs">Ensure OPENAI_API_KEY is configured.</span>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Score + Summary */}
      <div className="flex items-start gap-4">
        <ScoreRing score={lead.leadScore} size={72} />
        <div className="flex-1 min-w-0">
          <div className="text-xs text-slate-400 mb-1">AI Lead Score</div>
          <p className="text-sm text-slate-700 leading-relaxed">{lead.aiSummary}</p>
        </div>
      </div>

      {/* Qualification Grid */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        <Field label="Industry"     value={lead.industry} />
        <Field label="Company Size" value={lead.companySize} />
        <Field label="Budget Category">
          {lead.budgetCategory && <Badge type="budget" value={lead.budgetCategory} />}
        </Field>
        <Field label="Urgency">
          {lead.urgency && <Badge type="urgency" value={lead.urgency} />}
        </Field>
        <Field label="Recommended Service" value={lead.recommendedService} wide />
      </div>

      {/* Pain Points */}
      {lead.painPoints.length > 0 && (
        <div>
          <div className="text-xs font-medium text-slate-400 mb-2">Pain Points Identified</div>
          <div className="flex flex-wrap gap-1.5">
            {lead.painPoints.map((p, i) => (
              <span key={i} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded">
                {p}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
