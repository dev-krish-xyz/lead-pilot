import { Bot, Plus } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Tag from '../components/ui/Tag';
import { agents } from '../lib/mock';

function Toggle({ on }: { on: boolean }) {
  return (
    <div className={`w-9 h-5 rounded-full p-0.5 transition-colors ${on ? 'bg-brand-600' : 'bg-slate-200'}`}>
      <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${on ? 'translate-x-4' : ''}`} />
    </div>
  );
}

export default function AIAgentsPage() {
  const active = agents.filter((a) => a.enabled).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Agents"
        subtitle={`${active} of ${agents.length} autonomous agents running across your workflows`}
        action={
          <button className="inline-flex items-center gap-1.5 px-4 py-2 bg-ink-900 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-ink-800 hover:-translate-y-0.5 hover:shadow-card transition-all">
            <Plus className="w-4 h-4" /> New agent
          </button>
        }
      />

      <div className="grid sm:grid-cols-2 gap-4">
        {agents.map((a) => (
          <div key={a.id} className="bg-white ring-1 ring-slate-900/[0.06] shadow-soft rounded-2xl p-5 transition-all hover:shadow-card">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-violet-600 flex items-center justify-center shadow-lg shadow-brand-600/25 flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-ink-900">{a.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-xs">{a.role}</p>
                </div>
              </div>
              <Toggle on={a.enabled} />
            </div>

            <div className="mt-4 pt-4 border-t border-slate-900/[0.06] flex items-center gap-4 text-xs text-slate-400">
              <Tag color={a.enabled ? 'emerald' : 'slate'}>{a.enabled ? 'Active' : 'Paused'}</Tag>
              <span className="tabular-nums">{a.runs.toLocaleString()} runs</span>
              <span className="ml-auto">Last run {a.lastRun}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
