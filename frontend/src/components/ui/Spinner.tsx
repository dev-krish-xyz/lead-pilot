import clsx from 'clsx';

export default function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'w-6 h-6 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin',
        className
      )}
    />
  );
}
