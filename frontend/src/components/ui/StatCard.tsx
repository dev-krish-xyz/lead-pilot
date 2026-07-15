import { LucideIcon } from 'lucide-react';
import clsx from 'clsx';

type Color = 'blue' | 'emerald' | 'amber' | 'violet';

// Gradient icon tiles — mirror the landing feature-card language
const C: Record<Color, string> = {
  blue:    'from-brand-500 to-violet-600  shadow-brand-600/25',
  emerald: 'from-emerald-400 to-teal-600  shadow-emerald-600/25',
  amber:   'from-amber-400 to-orange-600  shadow-amber-600/25',
  violet:  'from-violet-500 to-fuchsia-600 shadow-violet-600/25',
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
    <div className="group relative bg-white rounded-2xl ring-1 ring-slate-900/[0.06] shadow-soft p-5 overflow-hidden transition-all hover:shadow-card hover:-translate-y-0.5">
      <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-[radial-gradient(circle,rgba(129,140,248,0.16),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-slate-500 font-medium">{label}</span>
          <div className={clsx('w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center shadow-lg', C[color])}>
            <Icon className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="text-3xl font-bold text-ink-900 tracking-tight tabular-nums">{value}</div>
        {subtitle && <div className="text-xs text-slate-400 mt-1">{subtitle}</div>}
      </div>
    </div>
  );
}
