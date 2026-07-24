import { format } from 'date-fns';
import { FolderKanban, Loader, CheckCircle2, CalendarClock, Plus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import Tag from '../components/ui/Tag';
import { projects, PROJECT_COLOR } from '../lib/mock';

export default function ProjectsPage() {
  const active = projects.filter((p) => p.status !== 'Delivered').length;
  const inProgress = projects.filter((p) => p.status === 'In Progress').length;
  const delivered = projects.filter((p) => p.status === 'Delivered').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        subtitle="Delivery workspaces for every won deal"
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Plus className="w-4 h-4" /> New project
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active" value={active} icon={FolderKanban} color="blue" subtitle="In flight" />
        <StatCard label="In Progress" value={inProgress} icon={Loader} color="violet" subtitle="Being built" />
        <StatCard label="Delivered" value={delivered} icon={CheckCircle2} color="emerald" subtitle="Shipped" />
        <StatCard label="On-time" value="92%" icon={CalendarClock} color="amber" subtitle="Last 90 days" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="group bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl p-5 transition-all hover:shadow-card hover:-translate-y-0.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-ink-900">{p.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{p.customer}</p>
              </div>
              <Tag color={PROJECT_COLOR[p.status]}>{p.status}</Tag>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-slate-400">Progress</span>
                <span className="font-semibold text-ink-900 tabular-nums">{p.progress}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500" style={{ width: `${p.progress}%` }} />
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-900/[0.06] flex items-center justify-between text-xs text-slate-400">
              <span>{p.owner}</span>
              <span className="inline-flex items-center gap-1"><CalendarClock className="w-3.5 h-3.5" /> {format(new Date(p.due), 'MMM d')}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
