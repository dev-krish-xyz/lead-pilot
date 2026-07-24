import clsx from 'clsx';

export type TagColor =
  | 'slate' | 'brand' | 'violet' | 'blue'
  | 'emerald' | 'amber' | 'red' | 'orange';

const CLS: Record<TagColor, string> = {
  slate:   'bg-slate-100   text-slate-600',
  brand:   'bg-brand-100   text-brand-700',
  violet:  'bg-violet-100  text-violet-700',
  blue:    'bg-blue-100    text-blue-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  amber:   'bg-amber-100   text-amber-800',
  red:     'bg-red-100     text-red-700',
  orange:  'bg-orange-100  text-orange-700',
};

interface TagProps {
  color?: TagColor;
  children: React.ReactNode;
  className?: string;
}

// Generic colored pill for statuses across the app (invoices, projects, agents…).
export default function Tag({ color = 'slate', children, className }: TagProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap',
        CLS[color],
        className
      )}
    >
      {children}
    </span>
  );
}
