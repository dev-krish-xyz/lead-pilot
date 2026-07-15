import clsx from 'clsx';

const STATUS_CLS: Record<string, string> = {
  NEW:           'bg-slate-100  text-slate-700',
  QUALIFIED:     'bg-blue-100   text-blue-700',
  CONTACTED:     'bg-violet-100 text-violet-700',
  PROPOSAL_SENT: 'bg-amber-100  text-amber-700',
  WON:           'bg-emerald-100 text-emerald-700',
  LOST:          'bg-red-100    text-red-700',
};

const URGENCY_CLS: Record<string, string> = {
  Low:      'bg-slate-100  text-slate-600',
  Medium:   'bg-yellow-100 text-yellow-700',
  High:     'bg-orange-100 text-orange-700',
  Critical: 'bg-red-100    text-red-700',
};

const BUDGET_CLS: Record<string, string> = {
  Low:        'bg-slate-100  text-slate-600',
  Medium:     'bg-blue-100   text-blue-700',
  High:       'bg-violet-100 text-violet-700',
  Enterprise: 'bg-amber-100  text-amber-800',
};

interface BadgeProps {
  type: 'status' | 'urgency' | 'budget';
  value: string;
  className?: string;
}

export default function Badge({ type, value, className }: BadgeProps) {
  const map = type === 'status' ? STATUS_CLS : type === 'urgency' ? URGENCY_CLS : BUDGET_CLS;
  const label = type === 'status' ? value.replace(/_/g, ' ') : value;

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap',
        map[value] ?? 'bg-slate-100 text-slate-600',
        className
      )}
    >
      {label}
    </span>
  );
}
