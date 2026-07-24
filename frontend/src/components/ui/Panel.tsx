import clsx from 'clsx';

interface PanelProps {
  title?: string;
  action?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}

// Standard surface card — mirrors the panel pattern used across the app.
export default function Panel({ title, action, className, bodyClassName, children }: PanelProps) {
  return (
    <div className={clsx('bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl overflow-hidden', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-900/[0.06]">
          {title && <h2 className="text-sm font-semibold text-ink-900">{title}</h2>}
          {action}
        </div>
      )}
      <div className={clsx(!title && !action ? 'p-5' : 'p-5', bodyClassName)}>{children}</div>
    </div>
  );
}
