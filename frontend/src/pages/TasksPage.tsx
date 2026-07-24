import { format } from 'date-fns';
import { Sparkles, Plus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Tag, { TagColor } from '../components/ui/Tag';
import { tasks, Task, TaskStatus } from '../lib/mock';

const COLUMNS: { status: TaskStatus; label: string }[] = [
  { status: 'Todo', label: 'To Do' },
  { status: 'In Progress', label: 'In Progress' },
  { status: 'Done', label: 'Done' },
];

const PRIORITY_COLOR: Record<Task['priority'], TagColor> = {
  Low: 'slate', Medium: 'blue', High: 'orange',
};

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        subtitle="Your work, with AI surfacing what matters next"
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Plus className="w-4 h-4" /> New task
          </button>
        }
      />

      <div className="grid md:grid-cols-3 gap-4">
        {COLUMNS.map((col) => {
          const items = tasks.filter((t) => t.status === col.status);
          return (
            <div key={col.status} className="rounded-2xl bg-slate-50 ring-1 ring-slate-900/[0.05] p-3">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-semibold text-slate-600">{col.label}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white ring-1 ring-slate-900/[0.06] text-slate-500 font-medium">{items.length}</span>
              </div>
              <div className="space-y-2">
                {items.map((t) => (
                  <div key={t.id} className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-xl p-3.5 transition-all hover:shadow-card">
                    <p className={`text-sm text-ink-900 leading-snug ${t.status === 'Done' ? 'line-through text-slate-400' : ''}`}>{t.title}</p>
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <Tag color={PRIORITY_COLOR[t.priority]}>{t.priority}</Tag>
                      {t.aiSuggested && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-600">
                          <Sparkles className="w-3 h-3" /> AI
                        </span>
                      )}
                      <span className="ml-auto text-[11px] text-slate-400">{format(new Date(t.due), 'MMM d')}</span>
                    </div>
                    {t.linked && <div className="mt-2 text-[11px] text-slate-400">↳ {t.linked}</div>}
                  </div>
                ))}
                {items.length === 0 && <div className="text-center py-6 text-xs text-slate-400">Nothing here</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
