import { LucideIcon } from 'lucide-react';
import clsx from 'clsx';

type Color = 'blue' | 'emerald' | 'amber' | 'violet';

const C: Record<Color, string> = {
  blue:    'bg-blue-100    text-blue-600',
  emerald: 'bg-emerald-100 text-emerald-600',
  amber:   'bg-amber-100   text-amber-600',
  violet:  'bg-violet-100  text-violet-600',
};

interface StatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  color: Color;
  subtitle?: string;
}

export default function StatCard({ label, value, icon: Icon, color, subtitle }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-slate-500 font-medium">{label}</span>
        <div className={clsx('w-9 h-9 rounded-lg flex items-center justify-center', C[color])}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="text-3xl font-bold text-slate-900">{value}</div>
      {subtitle && <div className="text-xs text-slate-400 mt-1">{subtitle}</div>}
    </div>
  );
}
